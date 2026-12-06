#!/usr/bin/env python3
"""One urlset at /sitemap.xml. Canonical host from SITE_ORIGIN.

A sitemap index is for files near the 50_000 URL / 50 MB cap. This site is ~1_000
URLs: a single file is what Google documents as the default, and AI crawlers
that fetch robots.txt → Sitemap get every loc in one hop (no index recursion).
"""
from __future__ import annotations

import json
import os
from xml.sax.saxutils import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "data" / "municipios" / "_index.json"
CATALOG_INDEX = ROOT / "data" / "catalog" / "municipios_index.json"
SRC_INDEX = ROOT / "src" / "lib" / "data" / "municipios_index.generated.json"
MUN_DIR = ROOT / "data" / "municipios"
REVIEWS_PATH = ROOT / "data" / "municipal-reviews.json"
REVIEWS = json.loads(REVIEWS_PATH.read_text(encoding="utf-8")) if REVIEWS_PATH.exists() else {}


def load_best_index() -> list:
    if not INDEX.exists():
        raise SystemExit("no municipio index at data/municipios/_index.json")
    rows = json.loads(INDEX.read_text(encoding="utf-8"))
    if not isinstance(rows, list) or not rows:
        raise SystemExit("empty municipio index")
    return rows


def is_ficha_indexable(rec: dict) -> bool:
    """Keep in lockstep with src/lib/seo/localSignals.ts (playbook ≥5 of 7)."""
    n = 0
    sede = rec.get("sede_url") or ""
    if str(sede).startswith("http") and "rutatramite." not in str(sede).lower():
        n += 1
    online = rec.get("online")
    cita_previa = rec.get("cita_previa")
    if online in (True, False, "partial") or cita_previa in (
        "required",
        "recommended",
        "walk-in",
    ):
        n += 1
    if rec.get("cita_url") or cita_previa == "walk-in":
        n += 1
    oficinas = rec.get("oficinas") or []
    if any(str(o.get("direccion") or "").strip() for o in oficinas):
        n += 1
    if any(str(o.get("telefono") or "").strip() for o in oficinas):
        n += 1
    if rec.get("docs_extra"):
        n += 1
    if rec.get("last_verified") and rec.get("source_urls"):
        n += 1
    import re
    evidence = rec.get("evidence") or {}
    supported = all(
        (e := evidence.get(key, {})).get("source_url", "").startswith(("http://", "https://"))
        and "rutatramite." not in e["source_url"].lower()
        and e["source_url"] in rec.get("source_urls", [])
        and re.fullmatch(r"\d{4}-\d{2}-\d{2}", e.get("checked_at", ""))
        for key in ("alta", "docs_extra", "canal")
    )
    return bool(supported and rec.get("tramite_alta_url") and rec.get("docs_extra") and rec.get("status") == "published" and rec.get("confidence") == "official" and n >= 5)


def load_municipio_record(ine_code: str, fallback: dict) -> dict:
    p = MUN_DIR / f"{ine_code}.json"
    if p.exists():
        try:
            rec = json.loads(p.read_text(encoding="utf-8"))
            if isinstance(rec, dict):
                return {**rec, **REVIEWS.get(ine_code, {})}
        except json.JSONDecodeError:
            pass
    return {**fallback, **REVIEWS.get(ine_code, {})}
TERR = ROOT / "data" / "geo" / "territories.json"
PUBLIC = ROOT / "public"


def canonical_origin(raw: str | None) -> str:
    origin = (raw or "https://rutatramite.com").strip().rstrip("/")
    if origin.lower() in {
        "https://rutatramite.es",
        "http://rutatramite.es",
        "https://www.rutatramite.es",
        "http://www.rutatramite.es",
    }:
        return "https://rutatramite.com"
    return origin


ORIGIN = canonical_origin(os.environ.get("NEXT_PUBLIC_SITE_URL", os.environ.get("SITE_ORIGIN", "https://rutatramite.com")))

# Split leftovers from the old index layout — remove so they cannot 200 with stale lists.
LEGACY = ("sitemap-core.xml", "sitemap-provincias.xml", "sitemap-municipios.xml")

CORE = [
    "/recursos/padron-municipal",
    "/ayudas",
    "/transporte",
    "/alquiler",
    "/alquiler/ayudas-por-comunidad",
    "/alquiler/bono-alquiler-joven",
    "/alquiler/plan-vivienda-2026-2030",
    "/alquiler/bono-alquiler-joven-madrid",
    "/alquiler/bono-alquiler-joven-andalucia",
    "/alquiler/ayudas-alquiler-cataluna",
    "/alquiler/decretos-vivienda-derogados-octubre-2026",
    "/alquiler/propuestas-vivienda-6-octubre-2026",
    "/elecciones",
    "/ayudas-por-gobierno",
    "/elecciones/promesas",
    "/elecciones/promesas/que-propone-cada-partido-vivienda",
    "/elecciones/promesas/que-propone-cada-partido-impuestos",
    "/elecciones/promesas/que-propone-cada-partido-empleo-y-salarios",
    "/elecciones/promesas/que-propone-cada-partido-inmigracion",
    "/elecciones/promesas/que-propone-cada-partido-burocracia-y-cita-previa",
    "/elecciones/promesas/que-propone-cada-partido-pensiones",
    "/elecciones/promesas/que-propone-cada-partido-sanidad",
    "/elecciones/promesas/que-propone-cada-partido-educacion",
    "/elecciones/promesas/que-propone-cada-partido-instituciones-y-gasto-publico",
    "/elecciones/promesas/partido-pp",
    "/elecciones/promesas/partido-psoe",
    "/elecciones/promesas/partido-vox",
    "/elecciones/promesas/partido-frente-amplio",
    "/elecciones/promesas/partido-podemos",
    "/elecciones/promesas/partido-democracia-21",
    "/elecciones/promesas/otros-partidos",
    "/elecciones/promesas/comunidad-andalucia",
    "/elecciones/promesas/comunidad-aragon",
    "/elecciones/promesas/comunidad-asturias",
    "/elecciones/promesas/comunidad-illes-balears",
    "/elecciones/promesas/comunidad-canarias",
    "/elecciones/promesas/comunidad-cantabria",
    "/elecciones/promesas/comunidad-castilla-y-leon",
    "/elecciones/promesas/comunidad-castilla-la-mancha",
    "/elecciones/promesas/comunidad-cataluna",
    "/elecciones/promesas/comunidad-comunitat-valenciana",
    "/elecciones/promesas/comunidad-extremadura",
    "/elecciones/promesas/comunidad-galicia",
    "/elecciones/promesas/comunidad-madrid",
    "/elecciones/promesas/comunidad-murcia",
    "/elecciones/promesas/comunidad-navarra",
    "/elecciones/promesas/comunidad-pais-vasco",
    "/elecciones/promesas/comunidad-la-rioja",
    "/elecciones/promesas/comunidad-ceuta",
    "/elecciones/promesas/comunidad-melilla",
    "/elecciones/promesas/perfil-estudiante",
    "/elecciones/promesas/perfil-familia",
    "/elecciones/promesas/perfil-joven-alquiler",
    "/elecciones/promesas/perfil-jubilado",
    "/elecciones/promesas/perfil-autonomo",
    "/elecciones/promesas/perfil-parado",
    "/elecciones/promesas/perfil-dependencia",
    "/elecciones/promesas/metodologia",
    "/elecciones/programas-electorales-29n",
    "/elecciones/iva-vivienda-4-por-ciento",
    "/elecciones/prestamo-tu-casa-50000-euros",
    "/elecciones/deduccion-alquiler-10-por-ciento",
    "/elecciones/prorroga-alquiler-dos-anos",
    "/elecciones/prioridad-nacional-que-es",
    "/elecciones/propuesta-fin-cita-previa",
    "/elecciones/salario-minimo-1800-euros",
    "/elecciones/deflactar-irpf-que-significa",
    "/elecciones/como-se-elige-presidente-gobierno",
    "/elecciones/diputados-por-provincia-29n",
    "/elecciones/contrato-con-espana-pp",
    "/elecciones/voto-nulo-ejemplos",
    "/elecciones/dos-papeletas-en-el-mismo-sobre",
    "/elecciones/papeleta-rota-voto-nulo",
    "/elecciones/escribir-en-la-papeleta",
    "/elecciones/objeto-en-el-sobre-de-votacion",
    "/elecciones/debate-electoral-29n",
    "/elecciones/sorteo-mesa-electoral-29n",
    "/elecciones/excusa-mesa-electoral",
    "/elecciones/modelo-escrito-excusa-mesa-electoral",
    "/elecciones/suplente-mesa-electoral",
    "/elecciones/primero-en-votar-mesa-electoral",
    "/elecciones/excusa-mesa-electoral-denegada",
    "/elecciones/notificacion-mesa-electoral-que-hacer",
    "/elecciones/mesa-electoral-casos-especiales",
    "/elecciones/mesa-electoral-vivo-fuera",
    "/elecciones/mesa-electoral-examen-estudiante",
    "/elecciones/mesa-electoral-trabajo-fuera",
    "/elecciones/mesa-electoral-cuidado-familiar-dependiente",
    "/elecciones/mesa-electoral-hijos-pequenos",
    "/elecciones/tarjeta-censal-cuando-llega",
    "/elecciones/no-recibir-propaganda-electoral",
    "/elecciones/candidaturas-29n-boe",
    "/elecciones/cuando-habra-gobierno-29n",
    "/elecciones/cis-preelectoral-29n",
    "/elecciones/que-pasa-si-no-voto",
    "/elecciones/quiere-algun-partido-quitar-las-pensiones",
    "/elecciones/quiere-el-pp-quitar-las-pensiones",
    "/elecciones/quiere-el-psoe-quitar-las-pensiones",
    "/elecciones/quiere-vox-quitar-las-pensiones",
    "/elecciones/encuestas-29n",
    "/elecciones/miente-el-cis",
    "/elecciones/estudio-error-cis-generales",
    "/elecciones/cuanto-vale-tu-voto-por-provincia-29n",
    "/elecciones/sanchez-la-revuelta-29n",
    "/elecciones/agenda-mitines-29n",
    "/elecciones/podcasts-entrevistas-candidatos-29n",
    "/elecciones/voto-util-29n",
    "/elecciones/feijoo-cadena-ser-29n",
    "/trabajo/salario-minimo-irpf-2026",
    "/trabajo/verifactu-obligatorio-1-enero-2027",
    "/trabajo/autonomos-cambio-base-cotizacion-2027",
    "/trabajo/donativos-desgravar-antes-31-diciembre",
    "/trabajo/regularizacion-cuotas-autonomos-notificacion",
    "/trabajo/carta-revalorizacion-pensiones-2027",
    "/trabajo/plan-auto-plus-ayuda-coche-electrico",
    "/trabajo/jubilacion-anticipada-2026",
    "/trabajo/pension-no-contributiva-2026",
    "/trabajo/nomina-enero-2027",
    "/trabajo/mei-2027-cuanto-sube-cotizacion",
    "/elecciones/hora-canarias-29n",
    "/elecciones/formentera-senador-propio-29n",
    "/elecciones/cuantas-cruces-senado-provincia-isla",
    "/elecciones/ceuta-melilla-29n",
    "/elecciones/candidatos-senado-islas-29n",
    "/elecciones/papeletas-bilingues-29n",
    "/elecciones/transporte-para-ir-a-votar-29n",
    "/elecciones/votar-en-situaciones-especiales",
    "/elecciones/votar-en-residencia-o-dependiente",
    "/elecciones/votar-con-discapacidad-intelectual",
    "/elecciones/votar-con-persona-de-confianza",
    "/elecciones/ir-a-votar-con-camiseta-o-chapa",
    "/elecciones/hacer-foto-al-voto",
    "/elecciones/mapa-voto-util-29n",
    "/elecciones/cocina-de-las-encuestas",
    "/elecciones/como-se-hace-una-encuesta-electoral",
    "/elecciones/intencion-directa-vs-estimacion-de-voto",
    "/elecciones/margen-de-error-encuestas",
    "/elecciones/barometro-cis-que-es",
    "/elecciones/aciertos-y-fallos-de-las-encuestas",
    "/elecciones/como-leer-una-encuesta",
    "/elecciones/ficha-tecnica-encuesta",
    "/elecciones/indecisos-y-voto-oculto",
    "/elecciones/encuesta-a-pie-de-urna",
    "/elecciones/por-que-las-encuestas-dan-horquillas-de-escanos",
    "/elecciones/encuestas-falsas-en-redes",
    "/elecciones/mayoria-absoluta-176-escanos",
    "/elecciones/repeticion-electoral",
    "/elecciones/campana-y-precampana",
    "/elecciones/barrera-del-3-por-ciento-y-voto-util",
    "/elecciones/a-quien-beneficia-el-voto-en-blanco",
    "/elecciones/como-comparar-programas-electorales",
    "/elecciones/quiere-frente-amplio-quitar-las-pensiones",
    "/elecciones/quiere-podemos-quitar-las-pensiones",
    "/trabajo",
    "/trabajo/vida-laboral",
    "/trabajo/cita-previa-sepe",
    "/trabajo/ingreso-minimo-vital",
    "/trabajo/revalorizacion-pensiones-2026",
    "/trabajo/como-pedir-la-jubilacion",
    "/trabajo/pension-viudedad-pareja-de-hecho-con-hijos",
    "/trabajo/fondo-garantia-pago-alimentos-300-euros",
    "/dni/clave-registrarse",
    "/dni/certificado-digital-fnmt",
    "/ayudas-por-gobierno/estudiantes",
    "/ayudas-por-gobierno/familias",
    "/ayudas-por-gobierno/jovenes-alquiler",
    "/ayudas-por-gobierno/jubilados",
    "/ayudas-por-gobierno/autonomos",
    "/ayudas-por-gobierno/desempleados",
    "/ayudas-por-gobierno/discapacidad-dependencia",
    "/elecciones/voto-por-correo",
    "/elecciones/calendario-29-noviembre",
    "/elecciones/quien-puede-votar",
    "/elecciones/nuevo-partido-coalicion",
    "/elecciones/huelga-general-sindicatos",
    "/elecciones/pedir-voto-por-correo-por-internet",
    "/elecciones/pedir-voto-por-correo-en-correos",
    "/elecciones/documentacion-voto-por-correo",
    "/elecciones/enviar-voto-por-correo",
    "/elecciones/no-me-llega-voto-por-correo",
    "/elecciones/votar-en-persona-tras-pedir-correo",
    "/elecciones/voto-residentes-extranjero-cera",
    "/elecciones/votar-ley-de-nietos-29n",
    "/elecciones/promesas-incumplidas",
    "/alquiler/caso-maricarmen-desahucio",
    "/trabajo/huelga-general-11-noviembre",
    "/elecciones/voto-temporalmente-fuera-erta",
    "/elecciones/consultar-censo-electoral",
    "/elecciones/donde-voto-mesa-electoral",
    "/elecciones/mesa-electoral-soria",
    "/elecciones/mesa-electoral-valladolid",
    "/elecciones/mesa-electoral-madrid",
    "/elecciones/mesa-electoral-zaragoza",
    "/elecciones/mesa-electoral-valencia",
    "/elecciones/mesa-electoral-cordoba",
    "/elecciones/mesa-electoral-granada",
    "/elecciones/mesa-electoral-palma",
    "/elecciones/mesa-electoral-las-palmas-de-gran-canaria",
    "/elecciones/mesa-electoral-santander",
    "/elecciones/mesa-electoral-guadalajara",
    "/elecciones/mesa-electoral-avila",
    "/elecciones/mesa-electoral-leon",
    "/elecciones/mesa-electoral-palencia",
    "/elecciones/mesa-electoral-segovia",
    "/elecciones/mesa-electoral-barcelona",
    "/elecciones/mesa-electoral-girona",
    "/elecciones/mesa-electoral-lleida",
    "/elecciones/mesa-electoral-elche",
    "/elecciones/mesa-electoral-caceres",
    "/elecciones/mesa-electoral-vigo",
    "/elecciones/mesa-electoral-logrono",
    "/elecciones/mesa-electoral-murcia",
    "/elecciones/mesa-electoral-pamplona",
    "/elecciones/mesa-electoral-vitoria-gasteiz",
    "/elecciones/mesa-electoral-por-ciudad",
    "/elecciones/que-llevar-a-votar",
    "/elecciones/dni-caducado-votar",
    "/elecciones/miembro-de-mesa",
    "/elecciones/miembro-de-mesa-dieta-y-permisos",
    "/elecciones/cuando-se-cobra-la-dieta-de-mesa",
    "/elecciones/voluntario-mesa-electoral",
    "/elecciones/que-pasa-si-no-voy-a-la-mesa",
    "/elecciones/horario-mesa-electoral",
    "/elecciones/permiso-trabajo-para-votar",
    "/elecciones/voto-accesible-braille",
    "/elecciones/votar-hospitalizado-o-enfermo",
    "/elecciones/votar-por-primera-vez",
    "/elecciones/extranjeros-pueden-votar-generales",
    "/elecciones/voto-nulo-y-voto-en-blanco",
    "/elecciones/como-se-reparten-los-escanos",
    "/elecciones/como-votar-al-senado",
    "/elecciones/jornada-de-reflexion",
    "/elecciones/encuestas-prohibidas",
    "/elecciones/interventores-y-apoderados",
    "/elecciones/cambio-de-domicilio-y-censo",
    "/elecciones/resultados-y-escrutinio",
    "/elecciones/junta-electoral-central",
    "/elecciones/bulos-y-fraudes-electorales",
    "/elecciones/preguntas-frecuentes-29n",
    "/elecciones/como-votar-el-dia-29",
    "/becas/ayudas-estudiantes",
    "/becas/apoyo-educativo",
    "/",
    "/empadronarse",
    "/quienes-somos",
    "/metodologia",
    "/fuentes",
    "/aviso-legal",
    "/privacidad",
    "/contacto",
    "/empadronarse/con-contrato",
    "/empadronarse/sin-contrato",
    "/empadronarse/propietario",
    "/empadronarse/casa-de-familiar",
    "/empadronarse/menores",
    "/empadronarse/extranjeros-ue",
    "/empadronarse/extranjeros-no-ue",
    "/empadronarse/sin-hogar",
    "/empadronarse/volante-vs-certificado",
    "/empadronarse/renovacion-2-anos",
    "/empadronarse/cambio-de-domicilio",
    "/empadronarse/me-quieren-cobrar",
    "/empadronarse/cobro-en-el-contrato",
    "/empadronarse/baja",
    "/dni",
    "/dni/cita-previa",
    "/dni/renovar-caducado",
    "/dni/misma-cita-pasaporte",
    "/dni/primera-expedicion-menor",
    "/dni/checklist",
    "/dni/caducado-viajar-ue",
    "/dni/midni",
    "/dni/unidades-moviles",
    "/dni/cambio-domicilio",
    "/pasaporte",
    "/pasaporte/cita-previa",
    "/pasaporte/urgente",
    "/pasaporte/caducado-sin-cita",
    "/mudanza",
    "/hacienda/modelo-030",
    "/extranjeria",
    "/extranjeria/subsanar-regularizacion-correos",
    "/extranjeria/mercurio",
    "/extranjeria/cita-huellas-tie",
    "/extranjeria/certificado-registro-ue",
    "/extranjeria/nie",
    "/extranjeria/arraigo-padron",
    "/extranjeria/autorizacion-regreso",
    "/extranjeria/no-hay-citas",
    "/extranjeria/huellas-sin-citas-barcelona",
    "/extranjeria/tie-caducada-viajar",
    "/extranjeria/autorizacion-regreso-navidad",
    "/extranjeria/regularizacion-2026-resolucion",
    "/dni/no-hay-citas",
    "/dni/a-que-hora-se-liberan-citas",
    "/dni/paginas-clon-cita",
    "/dni/urgente-sin-cita",
    "/dni/perdido-volar",
    "/dni/caducado-multa",
    "/dni/caducado-banco",
    "/dni/caducado-vueling",
    "/pasaporte/bebe",
    "/pasaporte/salvoconducto",
    "/pasaporte/renovar-antes-caducar",
    "/empadronarse/volante-online",
    "/empadronarse/cita-previa-madrid",
    "/empadronarse/documentos-necesarios",
    "/empadronarse/cuanto-tarda-plazo",
    "/empadronarse/padron-y-voto-29n",
    "/empadronarse/formulario-empadronamiento-madrid",
    "/empadronarse/formulario-empadronamiento-barcelona",
    "/empadronarse/formulario-empadronamiento-sevilla",
    "/empadronarse/formulario-empadronamiento-zaragoza",
    "/empadronarse/formulario-empadronamiento-malaga",
    "/empadronarse/formulario-empadronamiento-valencia",
    "/empadronarse/formulario-empadronamiento-alicante",
    "/empadronarse/formulario-empadronamiento-murcia",
    "/empadronarse/formulario-empadronamiento-palma",
    "/colegio",
    "/colegio/cambiar-de-colegio-fuera-de-plazo",
    "/colegio/cambio-de-colegio-por-mudanza",
    "/colegio/documentos-matricula-colegio",
    "/colegio/autorizacion-recogida-menores",
    "/colegio/no-he-matriculado-a-mi-hijo",
    "/comedor",
    "/comedor/beca-comedor-fuera-de-plazo",
    "/comedor/no-puedo-pagar-comedor-escolar",
    "/comedor/documentos-alergia-comedor-escolar",
    "/comedor/impago-comedor-escolar",
    "/comedor/ies-sin-comedor",
    "/fp",
    "/fp/matricula-fp-en-septiembre",
    "/fp/convalidaciones-fp",
    "/bebe",
    "/bebe/tarjeta-sanitaria-bebe",
    "/bebe/cartilla-de-vacunacion-donde-se-saca",
    "/bebe/inscripcion-nacimiento-registro-civil",
    "/becas",
    "/becas/mec",
    "/becas/cobro-al-presentar",
    "/becas/mec/plazo",
    "/becas/mec/modificar-datos",
    "/becas/mec/cuando-se-cobra",
    "/becas/mec/estado",
    "/becas/mec/subsanacion",
    "/becas/mec/alegaciones",
    "/becas/mec/no-cobrada",
    "/becas/mec/denegada/por-patrimonio",
    "/becas/mec/compatibilidad/erasmus",
    "/becas/colaboracion",
    "/becas/autonomicas/beca-salario-gva",
    "/becas/autonomicas/ayudas-estudio-cyl",
    "/dni/consultar-cita",
    "/dni/viajar-reino-unido",
    "/extranjeria/nie-verde",
    "/extranjeria/nie-vs-nif",
    "/extranjeria/huellas-que-llevar",
    "/extranjeria/tie-recogida-cuanto-tarda",
    "/extranjeria/autorizacion-regreso-ex13",
    "/extranjeria/certificado-digital-nie",
    "/extranjeria/aviso-citacion-expediente",
    "/extranjeria/certificado-quien-cobra",
    "/colegio/cambiar-de-colegio-a-mitad-de-curso",
    "/colegio/cambio-de-colegio-por-acoso",
    "/colegio/lista-espera-escuela-infantil",
    "/colegio/escuela-infantil-publica",
    "/colegio/inscripcion-extraescolares-ayuntamiento",
    "/comedor/beca-comedor-2026-2027",
    "/comedor/menu-especial-comedor",
    "/transporte/t16-como-solicitar",
    "/transporte/abono-joven-estudiante",
    "/transporte/corte-ave-madrid-andalucia-reembolso",
    "/fp/cambiar-de-instituto-a-mitad-de-curso",
    "/fp/documentos-matricula-eso",
    "/fp/reserva-de-plaza-fp",
    "/bebe/calendario-vacunal-madrid",
    "/bebe/calendario-vacunal-castilla-y-leon",
    "/bebe/calendario-vacunal-por-comunidad",
    "/bebe/calendario-vacunal-andalucia",
    "/bebe/calendario-vacunal-aragon",
    "/bebe/calendario-vacunal-cataluna",
    "/bebe/calendario-vacunal-comunitat-valenciana",
    "/bebe/calendario-vacunal-murcia",
    "/bebe/calendario-vacunal-galicia",
    "/bebe/calendario-vacunal-navarra",
    "/bebe/apoyo-lactancia",
    "/bebe/certificado-vacunacion-descargar",
    "/bebe/cartilla-vacunacion-digital",
    "/bebe/libro-de-familia-vigente",
    "/bebe/prestacion-por-nacimiento",
    "/becas/mec/requisitos",
    "/becas/mec/bachillerato",
    "/becas/fp",
    "/becas/mec/no-devolver",
    "/becas/mec/cambio-estudios",
    "/becas/mec/renuncia",
    "/becas/muface",
    "/becas/residencia",
    "/becas/erasmus",
    "/becas/erasmus/complemento-regional",
    "/modelos",
    "/modelo-baja-voluntaria",
    "/baja-voluntaria-sin-preaviso",
    "/baja-periodo-de-prueba",
    "/modelo-finiquito",
    "/he-firmado-finiquito-puedo-reclamar",
    "/certificado-empresa-sepe",
    "/modelo-excedencia-voluntaria",
    "/modelo-reduccion-jornada",
    "/solicitud-vacaciones",
    "/reclamacion-salarios-modelo",
    "/solicitud-permiso-retribuido",
    "/preaviso-fin-alquiler",
    "/no-renovacion-alquiler",
    "/requerimiento-impago-alquiler",
    "/inventario-fianza-alquiler",
    "/autorizacion-empadronamiento",
    "/declaracion-responsable-padron",
    "/autorizacion-empadronar-menor",
    "/autorizacion-recogida-colegio",
    "/justificante-ausencia-escolar",
    "/solicitud-comedor-escolar",
    "/autorizacion-viaje-menor",
    "/autorizacion-representacion-tramite",
    "/acuse-de-recibo-modelo",
    "/modelo-subsanacion",
    "/modelo-030-cambio-domicilio",
    "/descargas",
    "/recursos",
    "/mayores/descuentos",
    "/mayores/descuentos/cambios",
    "/mayores/descuentos/tarjeta-dorada-renfe",
    "/mayores/descuentos/bono-social-electrico-pensionistas",
    "/mayores/descuentos/abono-mas-65-madrid",
    "/mayores/descuentos/viajes-imserso-precios-requisitos",
    "/mayores/descuentos/cine-senior-cultura-mayores",
]


FRESH_LASTMOD = {
    "/mayores/descuentos": "2026-11-15T19:00:00+01:00",
    "/mayores/descuentos/cambios": "2026-11-15T19:00:00+01:00",
    "/mayores/descuentos/tarjeta-dorada-renfe": "2026-11-15T19:00:00+01:00",
    "/mayores/descuentos/bono-social-electrico-pensionistas": "2026-11-15T19:00:00+01:00",
    "/mayores/descuentos/abono-mas-65-madrid": "2026-11-15T19:00:00+01:00",
    "/mayores/descuentos/viajes-imserso-precios-requisitos": "2026-11-15T19:00:00+01:00",
    "/mayores/descuentos/cine-senior-cultura-mayores": "2026-11-15T19:00:00+01:00",
    # 2026-11-10: tabla «Por comunidad» añadida al hub (datos de las 19 páginas de comunidad).
    "/elecciones/promesas": "2026-11-10T19:00:00+01:00",
    "/transporte/corte-ave-madrid-andalucia-reembolso": "2026-10-31T19:00:00+01:00",
    "/elecciones/voto-por-correo": "2026-10-31T19:00:00+01:00",
    "/elecciones/transporte-para-ir-a-votar-29n": "2026-10-31T19:00:00+01:00",
    "/elecciones/ficha-tecnica-encuesta": "2026-10-31T19:00:00+01:00",
    "/elecciones/mesa-electoral-soria": "2026-10-31T15:00:00+01:00",
    "/elecciones/mesa-electoral-valladolid": "2026-10-31T15:00:00+01:00",
    "/elecciones/mesa-electoral-madrid": "2026-10-31T15:00:00+01:00",
    "/elecciones/mesa-electoral-zaragoza": "2026-10-31T15:00:00+01:00",
    "/elecciones/mesa-electoral-valencia": "2026-10-31T15:00:00+01:00",
    "/elecciones/mesa-electoral-cordoba": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-granada": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-palma": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-las-palmas-de-gran-canaria": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-santander": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-guadalajara": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-avila": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-leon": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-palencia": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-segovia": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-barcelona": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-girona": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-lleida": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-elche": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-caceres": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-vigo": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-logrono": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-murcia": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-pamplona": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-vitoria-gasteiz": "2026-10-31T20:00:00+01:00",
    "/elecciones/mesa-electoral-por-ciudad": "2026-10-31T20:00:00+01:00",
    "/elecciones/donde-voto-mesa-electoral": "2026-10-31T15:00:00+01:00",
    "/empadronarse/canarias": "2026-10-24T11:15:00+02:00",
    "/empadronarse/canarias/santa-cruz-de-tenerife/santa-cruz-de-tenerife": "2026-10-24T11:15:00+02:00",
    "/quienes-somos": "2026-10-24T11:14:00+02:00",
    "/becas/mec/subsanacion": "2026-10-24T11:10:00+02:00",
    "/becas/mec/no-cobrada": "2026-10-24T11:10:00+02:00",
    "/becas/cobro-al-presentar": "2026-10-24T11:10:00+02:00",
    "/becas/apoyo-educativo": "2026-10-24T11:10:00+02:00",
    "/becas/colaboracion": "2026-10-24T11:10:00+02:00",
    "/becas/autonomicas/beca-salario-gva": "2026-10-24T11:10:00+02:00",
    "/becas/autonomicas/ayudas-estudio-cyl": "2026-10-24T11:10:00+02:00",
    "/extranjeria/arraigo-padron": "2026-10-24T11:10:00+02:00",
    "/extranjeria/nie": "2026-10-24T11:10:00+02:00",
    "/extranjeria/huellas-sin-citas-barcelona": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-andalucia": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-aragon": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-asturias": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-canarias": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-cantabria": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-castilla-la-mancha": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-castilla-y-leon": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-cataluna": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-ceuta": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-comunitat-valenciana": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-extremadura": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-galicia": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-illes-balears": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-la-rioja": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-madrid": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-melilla": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-murcia": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-navarra": "2026-10-24T11:10:00+02:00",
    "/elecciones/promesas/comunidad-pais-vasco": "2026-10-24T11:10:00+02:00",
    "/elecciones/prestamo-tu-casa-50000-euros": "2026-10-24T11:04:00+02:00",
    "/elecciones/bulos-y-fraudes-electorales": "2026-10-24T11:04:00+02:00",
    "/elecciones/diputados-por-provincia-29n": "2026-10-24T11:04:00+02:00",
    "/elecciones/como-votar-el-dia-29": "2026-10-24T11:04:00+02:00",
    "/elecciones/deflactar-irpf-que-significa": "2026-10-24T11:04:00+02:00",
    "/elecciones/prioridad-nacional-que-es": "2026-10-24T11:04:00+02:00",
    "/elecciones/propuesta-fin-cita-previa": "2026-10-24T11:04:00+02:00",
    "/elecciones/voto-accesible-braille": "2026-10-24T11:04:00+02:00",
    "/elecciones/votar-hospitalizado-o-enfermo": "2026-10-24T11:04:00+02:00",
    "/empadronarse/cantabria": "2026-10-24T11:00:00+02:00",
    "/empadronarse/la-rioja": "2026-10-24T11:00:00+02:00",
    "/empadronarse/comunidad-foral-de-navarra": "2026-10-24T11:00:00+02:00",
    "/empadronarse/principado-de-asturias": "2026-10-24T11:00:00+02:00",
    "/empadronarse/castilla-la-mancha": "2026-10-24T11:00:00+02:00",
    "/empadronarse/andalucia/cordoba/cordoba": "2026-10-24T11:35:00+02:00",
    "/empadronarse/galicia/a-coruna/la-coruna": "2026-10-24T11:35:00+02:00",
    "/empadronarse/andalucia/granada/granada": "2026-10-24T11:35:00+02:00",
    "/empadronarse/comunidad-de-madrid/madrid/madrid": "2026-10-24T11:35:00+02:00",
    "/empadronarse/andalucia/malaga/malaga": "2026-10-24T11:35:00+02:00",
    "/empadronarse/region-de-murcia/murcia/murcia": "2026-10-24T11:35:00+02:00",
    "/empadronarse/galicia/pontevedra/vigo": "2026-10-24T11:35:00+02:00",
    "/empadronarse/andalucia/sevilla/sevilla": "2026-10-24T11:35:00+02:00",
    "/empadronarse/comunidad-valenciana/valencia/valencia": "2026-10-24T11:35:00+02:00",
    "/empadronarse/castilla-y-leon/valladolid/valladolid": "2026-10-24T11:35:00+02:00",
    "/empadronarse/pais-vasco/bizkaia/bilbao": "2026-10-24T11:35:00+02:00",
    "/empadronarse/aragon/zaragoza/zaragoza": "2026-10-24T11:35:00+02:00",
    "/empadronarse/cataluna/barcelona/terrassa": "2026-10-24T11:35:00+02:00",
    "/empadronarse/comunidad-valenciana/alicante/elx-elche": "2026-10-24T11:35:00+02:00",
    "/empadronarse/cataluna/barcelona/barcelona": "2026-10-24T11:35:00+02:00",
    "/empadronarse/illes-balears/illes-balears/palma": "2026-10-24T11:35:00+02:00",
    "/empadronarse/comunidad-valenciana/alicante/alacant-alicante": "2026-10-24T11:35:00+02:00",
    "/empadronarse/cataluna/barcelona/lhospitalet-de-llobregat": "2026-10-24T11:35:00+02:00",
    "/empadronarse/comunidad-de-madrid": "2026-10-24T11:20:00+02:00",
    "/empadronarse/comunidad-de-madrid/madrid": "2026-10-24T11:20:00+02:00",
    "/empadronarse/cataluna": "2026-10-24T11:20:00+02:00",
    "/empadronarse/cataluna/barcelona": "2026-10-24T11:20:00+02:00",
    "/empadronarse/andalucia": "2026-10-24T11:20:00+02:00",
    "/empadronarse/comunidad-valenciana": "2026-10-24T11:20:00+02:00",
    "/empadronarse/andalucia/granada": "2026-10-24T11:20:00+02:00",
    "/empadronarse/andalucia/malaga": "2026-10-24T11:20:00+02:00",
    "/empadronarse/castilla-y-leon/valladolid": "2026-10-24T11:20:00+02:00",
    "/empadronarse/galicia/a-coruna": "2026-10-24T11:20:00+02:00",
    "/empadronarse/andalucia/cordoba": "2026-10-24T11:20:00+02:00",
    "/empadronarse/andalucia/sevilla": "2026-10-24T11:20:00+02:00",
    "/empadronarse/aragon": "2026-10-24T11:20:00+02:00",
    "/empadronarse/aragon/zaragoza": "2026-10-24T11:20:00+02:00",
    "/empadronarse/illes-balears": "2026-10-24T11:20:00+02:00",
    "/empadronarse/illes-balears/illes-balears": "2026-10-24T11:20:00+02:00",
    "/empadronarse/castilla-y-leon": "2026-10-24T11:20:00+02:00",
    "/empadronarse/comunidad-valenciana/alicante": "2026-10-24T11:20:00+02:00",
    "/empadronarse/comunidad-valenciana/valencia": "2026-10-24T11:20:00+02:00",
    "/empadronarse/galicia": "2026-10-24T11:20:00+02:00",
    "/empadronarse/galicia/pontevedra": "2026-10-24T11:20:00+02:00",
    "/empadronarse/region-de-murcia": "2026-10-24T11:20:00+02:00",
    "/empadronarse/region-de-murcia/murcia": "2026-10-24T11:20:00+02:00",
    "/empadronarse/pais-vasco": "2026-10-24T11:20:00+02:00",
    "/empadronarse/pais-vasco/bizkaia": "2026-10-24T11:20:00+02:00",
    # Mejoras fase 2 lote 1 (24-10): guías electorales flojas ampliadas con LOREG/CE/RDL 29/2026.
    "/elecciones/jornada-de-reflexion": "2026-10-24T12:40:00+02:00",
    "/elecciones/encuestas-prohibidas": "2026-10-24T12:40:00+02:00",
    "/elecciones/junta-electoral-central": "2026-10-24T12:40:00+02:00",
    "/elecciones/interventores-y-apoderados": "2026-10-24T12:40:00+02:00",
    "/elecciones/resultados-y-escrutinio": "2026-10-24T12:40:00+02:00",
    "/elecciones/voto-nulo-y-voto-en-blanco": "2026-10-24T12:40:00+02:00",
    "/elecciones/extranjeros-pueden-votar-generales": "2026-10-24T12:40:00+02:00",
    "/elecciones/que-llevar-a-votar": "2026-10-24T12:40:00+02:00",
    "/elecciones/dni-caducado-votar": "2026-10-24T12:40:00+02:00",
    "/elecciones/votar-en-persona-tras-pedir-correo": "2026-10-24T12:40:00+02:00",
    "/elecciones/como-se-elige-presidente-gobierno": "2026-10-24T12:40:00+02:00",
    "/elecciones/deduccion-alquiler-10-por-ciento": "2026-10-24T12:40:00+02:00",
    "/elecciones/prorroga-alquiler-dos-anos": "2026-10-24T12:40:00+02:00",
    # Mejoras fase 1 (auditoría 24-10): enlaces a promesas, sorteo de mesa, /becas fecha, /dni precio arriba.
    "/": "2026-10-24T12:00:00+02:00",
    "/elecciones": "2026-10-24T12:00:00+02:00",
    "/elecciones/sorteo-mesa-electoral-29n": "2026-10-24T12:00:00+02:00",
    "/becas": "2026-10-24T12:00:00+02:00",
    "/dni": "2026-10-24T12:00:00+02:00",
    # Actualización de última hora (Sánchez en The Wild Project), 23-10-2026.
    # Rutina 24-10-2026: agenda (Vox 27-29 oct, hora de Granada), IMOP 2.ª oleada, propuestas PP del 23-10.
    "/elecciones/podcasts-entrevistas-candidatos-29n": "2026-10-24T08:30:00+02:00",
    "/elecciones/agenda-mitines-29n": "2026-10-24T08:30:00+02:00",
    "/elecciones/encuestas-29n": "2026-10-24T08:30:00+02:00",
    "/elecciones/programas-electorales-29n": "2026-10-24T08:30:00+02:00",
    "/elecciones/mapa-voto-util-29n": "2026-10-24T08:30:00+02:00",
    # 14-11-2026: refuerzo de páginas clave (entradilla estable del hub /elecciones, enlaces de portada,
    # estado de los programas en /elecciones/promesas). Las guías llevan reviewedAt 2026-11-14.
    "/": "2026-11-14T13:00:00+01:00",
    "/elecciones": "2026-11-14T13:00:00+01:00",
    "/elecciones/promesas": "2026-11-14T13:00:00+01:00",
}


# 2026-10-31: fecha real de contenido por URL (dateModified del JSON-LD de cada página,
# generado con scripts/content_dates.py). Se usa la más reciente entre esa, FRESH_LASTMOD
# y la fecha de verificación del dato; si ninguna existe, no se emite <lastmod>.
_CD = Path(__file__).resolve().parents[1] / "data/sitemap-lastmod.json"
CONTENT_DATES: dict[str, str] = json.loads(_CD.read_text(encoding="utf-8")) if _CD.exists() else {}


def url_entry(path: str, lastmod: str | None = None) -> str:
    dates = [d[:10] for d in (lastmod, FRESH_LASTMOD.get(path), CONTENT_DATES.get(path)) if d]
    lastmod = max(dates) if dates else None
    loc = escape(f"{ORIGIN}{path}")
    modified = f"<lastmod>{escape(lastmod)}</lastmod>" if lastmod else ""
    return f"  <url><loc>{loc}</loc>{modified}</url>"


def urlset(entries: list[str]) -> str:
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(entries)
        + "\n</urlset>\n"
    )


def main() -> None:
    PUBLIC.mkdir(exist_ok=True)
    index = load_best_index()
    terr = json.loads(TERR.read_text(encoding="utf-8"))
    # Do not label a sitemap regeneration as a content review.
    entries = [url_entry(p, "2026-09-14" if p in ("/empadronarse", "/dni", "/pasaporte", "/recursos") else None) for p in CORE]
    # 2026-10-13: provincias only if they contain an indexable ficha (src/lib/seo/provinciaIndex.ts).
    keep_prov = {f"{m['ccaa_slug']}/{m['province_slug']}" for m in index if is_ficha_indexable(load_municipio_record(m["ine_code"], m))}
    for c in terr["ccaa"]:
        entries.append(url_entry(f"/empadronarse/{c['slug']}"))
        for code in c["province_codes"]:
            p = terr["provinces"][code]
            if f"{c['slug']}/{p['slug']}" in keep_prov:
                entries.append(url_entry(f"/empadronarse/{c['slug']}/{p['slug']}"))
    for m in index:
        rec = load_municipio_record(m["ine_code"], m)
        if is_ficha_indexable(rec):
            entries.append(url_entry(m["path"], rec.get("last_verified")))
    # 2026-11-10 plan fuerte (autorizado por Alonso): el sitemap solo lleva las URLs KEEP.
    # Las KEEP-OUT siguen online, indexables y enlazadas; las MERGE responden 301.
    consol = ROOT / "src" / "lib" / "seo" / "consolidacion-20261110.json"
    if consol.exists():
        import re as _re
        keep = set(json.loads(consol.read_text(encoding="utf-8"))["sitemap_keep"])
        def _p(e):
            return _re.search(r"<loc>([^<]*)</loc>", e).group(1)[len(ORIGIN):] or "/"
        entries = [e for e in entries if _p(e) in keep]
        got = {_p(e) for e in entries}
        if got != keep:
            raise SystemExit(f"sitemap_keep no coincide: faltan {sorted(keep - got)}")
    (PUBLIC / "sitemap.xml").write_text(urlset(entries), encoding="utf-8")
    for name in LEGACY:
        p = PUBLIC / name
        if p.exists():
            p.unlink()
    print("Wrote single sitemap.xml", len(entries), "urls origin=", ORIGIN)


if __name__ == "__main__":
    main()
