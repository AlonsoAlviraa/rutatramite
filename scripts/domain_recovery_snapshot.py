#!/usr/bin/env python3
"""Read-only KPI snapshot and gate evaluator for RutaTrámite domain recovery & monetization."""
from __future__ import annotations

import argparse
import json
import re
from datetime import date, datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
VPS_RENEWAL_DATE = date(2026, 12, 15)


def latest_gsc_snapshot(docs_dir: Path) -> Path | None:
    """Return the newest docs/seguimiento-opcion-a-*.json file if present."""
    matches = sorted(docs_dir.glob("seguimiento-opcion-a-*.json"))
    return matches[-1] if matches else None


def inspect_adsense_and_partners(root: Path) -> dict[str, Any]:
    """Detect whether AdSense auto-ads or partner cards are currently active in source."""
    layout_path = root / "src/app/layout.tsx"
    layout_text = layout_path.read_text(encoding="utf-8") if layout_path.exists() else ""
    uncommented = "\n".join(
        line
        for line in layout_text.splitlines()
        if not line.lstrip().startswith(("//", "*"))
    )
    adsense_active = bool(
        re.search(r"googlesyndication|google-adsense-account", uncommented)
    )

    partners_path = root / "src/lib/monetization/partners.ts"
    partners_text = (
        partners_path.read_text(encoding="utf-8") if partners_path.exists() else ""
    )
    enabled_matches = re.findall(
        r"^\s*enabled\s*:\s*(true|false)", partners_text, flags=re.MULTILINE
    )
    active_partners = sum(1 for val in enabled_matches if val == "true")
    return {
        "adsense_active_in_layout": adsense_active,
        "partner_slots_total": len(enabled_matches),
        "active_partners_count": active_partners,
    }


def evaluate_vps_renewal(today: date, renewal_date: date = VPS_RENEWAL_DATE) -> dict[str, Any]:
    """Compute remaining days and alert tier for the manual OVH VPS renewal."""
    days = (renewal_date - today).days
    if days <= 7:
        tier = "critical"
    elif days <= 14:
        tier = "warning"
    else:
        tier = "ok"
    return {
        "host": "vps-79f9a09d.vps.ovh.net",
        "due_date": renewal_date.isoformat(),
        "days_remaining": days,
        "alert_level": tier,
    }


def summarize_gsc_snapshot(data: dict[str, Any]) -> dict[str, Any]:
    """Summarize clicks, impressions, and URL inspection counts from a seguimiento JSON."""
    daily_rows = (data.get("daily_all") or {}).get("rows") or []
    clicks_28d = sum(int(r.get("clicks") or 0) for r in daily_rows)
    impr_28d = sum(int(r.get("impressions") or 0) for r in daily_rows)
    last_7 = daily_rows[-7:] if len(daily_rows) >= 7 else daily_rows
    clicks_7d = sum(int(r.get("clicks") or 0) for r in last_7)
    impr_7d = sum(int(r.get("impressions") or 0) for r in last_7)
    window_start = daily_rows[0]["keys"][0] if daily_rows else None
    window_end = daily_rows[-1]["keys"][0] if daily_rows else None
    last7_start = last_7[0]["keys"][0] if last_7 else None
    last7_end = last_7[-1]["keys"][0] if last_7 else None

    inspections = data.get("inspections") or []
    keep = [i for i in inspections if i.get("group") == "KEEP"]
    pruned = [i for i in inspections if i.get("group") == "PRUNED_NOINDEX"]
    return {
        "snapshot_date": data.get("date"),
        "checked_at": data.get("checked_at"),
        "daily_window": f"{window_start}..{window_end}" if window_start and window_end else None,
        "last_7_window": f"{last7_start}..{last7_end}" if last7_start and last7_end else None,
        "clicks_28d": clicks_28d,
        "impressions_28d": impr_28d,
        "clicks_7d": clicks_7d,
        "impressions_7d": impr_7d,
        "keep_inspected": len(keep),
        "keep_pass": sum(1 for i in keep if i.get("verdict") == "PASS"),
        "pruned_inspected": len(pruned),
        "pruned_blocked_by_noindex": sum(
            1 for i in pruned if i.get("indexingState") == "BLOCKED_BY_META_TAG"
        ),
    }


def evaluate_gates(
    *,
    monetization_code: dict[str, Any],
    keep_indexed_gsc: int,
    referring_domains: int,
    positive_4w_trend: bool,
    signed_partner_agreement: bool,
    yt_subs: int,
    yt_watch_hours: float,
    monthly_organic_visits: int,
    sustained_60d: bool,
    cwv_green: bool,
) -> dict[str, Any]:
    """Determine Gate 0..3 readiness purely from measured inputs."""
    gate_0 = (
        not monetization_code["adsense_active_in_layout"]
        and monetization_code["active_partners_count"] == 0
    )
    gate_1 = yt_subs >= 500 and yt_watch_hours >= 3000
    gate_2 = (
        keep_indexed_gsc >= 50
        and positive_4w_trend
        and referring_domains >= 5
        and signed_partner_agreement
    )
    gate_3 = monthly_organic_visits >= 10000 and sustained_60d and cwv_green

    highest = "Gate 0"
    if gate_3:
        highest = "Gate 3"
    elif gate_2:
        highest = "Gate 2"
    elif gate_1:
        highest = "Gate 1"

    return {
        "gate_0_recovery_clean": gate_0,
        "gate_1_youtube_ypp_tier1": gate_1,
        "gate_2_regulated_partners": gate_2,
        "gate_3_light_adsense": gate_3,
        "highest_unlocked_gate": highest,
        "inputs": {
            "keep_indexed_gsc": keep_indexed_gsc,
            "referring_domains": referring_domains,
            "positive_4w_trend": positive_4w_trend,
            "signed_partner_agreement": signed_partner_agreement,
            "yt_subs": yt_subs,
            "yt_watch_hours": yt_watch_hours,
            "monthly_organic_visits": monthly_organic_visits,
            "sustained_60d": sustained_60d,
            "cwv_green": cwv_green,
        },
    }


def build_snapshot(
    root: Path = ROOT,
    *,
    today: date | None = None,
    gsc_snapshot_path: Path | None = None,
    prod_audit_path: Path | None = None,
    lighthouse_path: Path | None = None,
    keep_indexed_gsc: int | None = None,
    referring_domains: int = 1,
    positive_4w_trend: bool = False,
    signed_partner_agreement: bool = False,
    yt_subs: int = 36,
    yt_watch_hours: float = 45.8,
    monthly_organic_visits: int = 0,
    sustained_60d: bool = False,
    cwv_green: bool = False,
) -> dict[str, Any]:
    """Build full deterministic domain recovery and monetization snapshot."""
    ref_today = today or datetime.now(timezone.utc).date()
    docs_dir = root / "docs"
    gsc_file = gsc_snapshot_path or latest_gsc_snapshot(docs_dir)
    prod_file = prod_audit_path or (docs_dir / "audit-production-after.json")
    consol_file = root / "src/lib/seo/consolidacion-20261110.json"
    lh_file = lighthouse_path or (docs_dir / "lighthouse-production-20261206.json")

    consol = json.loads(consol_file.read_text(encoding="utf-8"))
    prod = (
        json.loads(prod_file.read_text(encoding="utf-8"))
        if prod_file.exists()
        else {}
    )
    gsc_raw = (
        json.loads(gsc_file.read_text(encoding="utf-8"))
        if gsc_file and gsc_file.exists()
        else {}
    )
    gsc_summary = summarize_gsc_snapshot(gsc_raw) if gsc_raw else {}

    effective_keep_indexed = (
        keep_indexed_gsc
        if keep_indexed_gsc is not None
        else int(gsc_summary.get("keep_pass") or 0)
    )

    monetization_code = inspect_adsense_and_partners(root)
    lh_summary = None
    if lh_file.exists():
        lh_raw = json.loads(lh_file.read_text(encoding="utf-8"))
        lh_summary = [
            {"slug": r["slug"], "device": r["device"], "scores": r["scores"]}
            for r in lh_raw.get("results", [])
        ]

    return {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "reference_date": ref_today.isoformat(),
        "vps_renewal": evaluate_vps_renewal(ref_today),
        "seo_surface": {
            "sitemap_keep": len(consol.get("sitemap_keep") or []),
            "keep_out": len(consol.get("keep_out") or []),
            "redirects": len(consol.get("redirects") or {}),
        },
        "production_health": {
            "generated": prod.get("generated"),
            "sitemap_count": prod.get("sitemap_count"),
            "broken_link_targets": len(prod.get("broken_link_targets") or []),
            "linked_pages_outside_sitemap": len(
                prod.get("linked_pages_outside_sitemap") or []
            ),
            "issue_counts": prod.get("issue_counts") or {},
        },
        "gsc_progress": gsc_summary,
        "lighthouse": lh_summary,
        "monetization_code": monetization_code,
        "gates": evaluate_gates(
            monetization_code=monetization_code,
            keep_indexed_gsc=effective_keep_indexed,
            referring_domains=referring_domains,
            positive_4w_trend=positive_4w_trend,
            signed_partner_agreement=signed_partner_agreement,
            yt_subs=yt_subs,
            yt_watch_hours=yt_watch_hours,
            monthly_organic_visits=monthly_organic_visits,
            sustained_60d=sustained_60d,
            cwv_green=cwv_green,
        ),
    }


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root", default=str(ROOT))
    ap.add_argument("--output", help="Optional path to write JSON report.")
    ap.add_argument("--today", help="Override UTC reference date (YYYY-MM-DD).")
    ap.add_argument("--keep-indexed", type=int, default=None)
    ap.add_argument("--referring-domains", type=int, default=1)
    ap.add_argument("--positive-4w-trend", action="store_true")
    ap.add_argument("--signed-partner-agreement", action="store_true")
    ap.add_argument("--yt-subs", type=int, default=36)
    ap.add_argument("--yt-watch-hours", type=float, default=45.8)
    ap.add_argument("--monthly-organic-visits", type=int, default=0)
    ap.add_argument("--sustained-60d", action="store_true")
    ap.add_argument("--cwv-green", action="store_true")
    args = ap.parse_args()

    today = date.fromisoformat(args.today) if args.today else None
    report = build_snapshot(
        Path(args.root).resolve(),
        today=today,
        keep_indexed_gsc=args.keep_indexed,
        referring_domains=args.referring_domains,
        positive_4w_trend=args.positive_4w_trend,
        signed_partner_agreement=args.signed_partner_agreement,
        yt_subs=args.yt_subs,
        yt_watch_hours=args.yt_watch_hours,
        monthly_organic_visits=args.monthly_organic_visits,
        sustained_60d=args.sustained_60d,
        cwv_green=args.cwv_green,
    )
    rendered = json.dumps(report, ensure_ascii=False, indent=2)
    if args.output:
        out_path = Path(args.output)
        out_path.write_text(rendered + "\n", encoding="utf-8")
    print(
        json.dumps(
            {
                "reference_date": report["reference_date"],
                "vps_renewal": report["vps_renewal"],
                "production_health": report["production_health"],
                "monetization_code": report["monetization_code"],
                "highest_unlocked_gate": report["gates"]["highest_unlocked_gate"],
            },
            ensure_ascii=False,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
