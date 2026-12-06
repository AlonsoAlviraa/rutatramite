#!/usr/bin/env python3
"""Unit tests for domain_recovery_snapshot.py."""
from __future__ import annotations

import unittest
from datetime import date
from pathlib import Path

from domain_recovery_snapshot import (
    ROOT,
    build_snapshot,
    evaluate_gates,
    evaluate_vps_renewal,
)


class DomainRecoverySnapshotTests(unittest.TestCase):
    def test_real_repo_baseline_stays_at_gate_0_clean(self) -> None:
        snap = build_snapshot(ROOT, today=date(2026, 12, 6))
        self.assertEqual(snap["seo_surface"]["sitemap_keep"], 135)
        self.assertEqual(snap["seo_surface"]["keep_out"], 324)
        self.assertEqual(snap["seo_surface"]["redirects"], 29)
        self.assertEqual(snap["production_health"]["broken_link_targets"], 0)
        self.assertTrue(snap["gates"]["gate_0_recovery_clean"])
        self.assertFalse(snap["gates"]["gate_2_regulated_partners"])
        self.assertEqual(snap["gates"]["highest_unlocked_gate"], "Gate 0")
        self.assertFalse(snap["monetization_code"]["adsense_active_in_layout"])
        self.assertEqual(snap["monetization_code"]["partner_slots_total"], 3)
        self.assertEqual(snap["monetization_code"]["active_partners_count"], 0)

    def test_vps_renewal_alert_tiers(self) -> None:
        warn = evaluate_vps_renewal(date(2026, 12, 6))
        self.assertEqual(warn["days_remaining"], 9)
        self.assertEqual(warn["alert_level"], "warning")

        crit = evaluate_vps_renewal(date(2026, 12, 10))
        self.assertEqual(crit["days_remaining"], 5)
        self.assertEqual(crit["alert_level"], "critical")

        ok = evaluate_vps_renewal(date(2026, 11, 20))
        self.assertEqual(ok["alert_level"], "ok")

    def test_gate_2_and_gate_3_progression_thresholds(self) -> None:
        code_clean = {"adsense_active_in_layout": False, "active_partners_count": 0}
        g2 = evaluate_gates(
            monetization_code=code_clean,
            keep_indexed_gsc=55,
            referring_domains=6,
            positive_4w_trend=True,
            signed_partner_agreement=True,
            yt_subs=600,
            yt_watch_hours=3100,
            monthly_organic_visits=4500,
            sustained_60d=False,
            cwv_green=True,
        )
        self.assertTrue(g2["gate_1_youtube_ypp_tier1"])
        self.assertTrue(g2["gate_2_regulated_partners"])
        self.assertFalse(g2["gate_3_light_adsense"])
        self.assertEqual(g2["highest_unlocked_gate"], "Gate 2")

        g3 = evaluate_gates(
            monetization_code=code_clean,
            keep_indexed_gsc=90,
            referring_domains=12,
            positive_4w_trend=True,
            signed_partner_agreement=True,
            yt_subs=1200,
            yt_watch_hours=4200,
            monthly_organic_visits=12000,
            sustained_60d=True,
            cwv_green=True,
        )
        self.assertTrue(g3["gate_3_light_adsense"])
        self.assertEqual(g3["highest_unlocked_gate"], "Gate 3")


if __name__ == "__main__":
    unittest.main()
