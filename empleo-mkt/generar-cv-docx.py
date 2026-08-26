#!/usr/bin/env python3
"""Genera CV .docx compatible con Word y Google Docs (OOXML, sin python-docx)."""
import os
import zipfile
from datetime import datetime, timezone
from xml.sax.saxutils import escape

OUT = "/home/jairoprodev/proyectos/jairosaul.com/empleo-mkt/CV_Shantall_Zarai_Ascue_Valdez_CPS.docx"
DOWNLOADS = "/mnt/c/Users/jairo/Downloads/CV_Shantall_Zarai_Ascue_Valdez_CPS.docx"

INK = "1A2744"
ACCENT = "9B1C2C"
MUTED = "4A5568"
RULE = "D5DBE3"


def rpr(size, bold=False, italic=False, color=INK, spacing=None):
    bits = [f'<w:sz w:val="{size}"/><w:szCs w:val="{size}"/>']
    bits.append(f'<w:color w:val="{color}"/>')
    bits.append('<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>')
    if bold:
        bits.append("<w:b/><w:bCs/>")
    if italic:
        bits.append("<w:i/><w:iCs/>")
    if spacing is not None:
        bits.append(f'<w:spacing w:val="{spacing}"/>')
    return "<w:rPr>" + "".join(bits) + "</w:rPr>"


def run(text, size, bold=False, italic=False, color=INK, spacing=None):
    return (
        "<w:r>"
        + rpr(size, bold, italic, color, spacing)
        + f"<w:t xml:space=\"preserve\">{escape(text)}</w:t>"
        + "</w:r>"
    )


def p_style(inner, *, before=0, after=80, line=276, align=None, border_bottom=None, indent=None):
    jc = f'<w:jc w:val="{align}"/>' if align else ""
    pb = ""
    if border_bottom:
        pb = (
            "<w:pBdr><w:bottom w:val=\"single\" "
            f'w:sz="{border_bottom[0]}" w:space="4" w:color="{border_bottom[1]}"/></w:pBdr>'
        )
    ind = f'<w:ind w:left="{indent}"/>' if indent else ""
    ppr = (
        "<w:pPr>"
        f'<w:spacing w:before="{before}" w:after="{after}" w:line="{line}" w:lineRule="auto"/>'
        f"{jc}{pb}{ind}"
        "</w:pPr>"
    )
    return f"<w:p>{ppr}{inner}</w:p>"


def heading(text):
    inner = run(text.upper(), 18, bold=True, color=ACCENT, spacing=80)
    return p_style(inner, before=220, after=60, line=240, border_bottom=("6", RULE))


def body(text, *, after=80, align="both"):
    return p_style(run(text, 21), before=0, after=after, line=260, align=align)


def job_title(title, when):
    inner = run(title, 21, bold=True) + run("\t", 18, color=MUTED) + run(when, 18, color=MUTED)
    ppr = (
        "<w:pPr>"
        '<w:spacing w:before="140" w:after="20" w:line="240" w:lineRule="auto"/>'
        '<w:tabs><w:tab w:val="right" w:pos="9360"/></w:tabs>'
        "</w:pPr>"
    )
    return f"<w:p>{ppr}{inner}</w:p>"


def org_line(text):
    return p_style(run(text, 19, italic=True, color=MUTED), before=0, after=40, line=240)


def bullet(text):
    inner = run("•  ", 21, color=ACCENT) + run(text, 21)
    return p_style(inner, before=0, after=40, line="252", indent=200)


content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>
"""

rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>
"""

doc_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>
"""

styles = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>
        <w:sz w:val="21"/><w:szCs w:val="21"/>
        <w:color w:val="1A2744"/>
        <w:lang w:val="es-PE"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="80" w:line="260" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
  </w:style>
</w:styles>
"""

now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
core = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:dcterms="http://purl.org/dc/terms/"
  xmlns:dcmitype="http://purl.org/dc/dcmitype/"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>CV — Shantall Zarai Ascue Valdez</dc:title>
  <dc:creator>Shantall Zarai Ascue Valdez</dc:creator>
  <dc:description>Asistente de Marketing · Clínica Peruano Suiza</dc:description>
  <dcterms:created xsi:type="dcterms:W3CDTF">{now}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">{now}</dcterms:modified>
</cp:coreProperties>
"""

app = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"
  xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>CV generator</Application>
</Properties>
"""

paras = [
    p_style(run("Shantall Zarai Ascue Valdez", 36, bold=True), before=0, after=40, line=240),
    p_style(
        run("Comunicadora · Estrategia de marca, contenido e imagen institucional", 21, bold=True, color=ACCENT),
        before=0,
        after=40,
        line=240,
    ),
    p_style(
        run("Cusco, Perú  ·  +51 990 551 461  ·  shan.asdez@gmail.com  ·  linkedin.com/in/shantallzarai", 18, color=MUTED),
        before=0,
        after=120,
        line=240,
        border_bottom=("18", INK),
    ),
    heading("Perfil"),
    body(
        "Bachiller en Ciencias de la Comunicación (UNSAAC). Cofundadora y CMO de ADIS: defino estrategia de marca, calendario de contenido y vocería, y produzco piezas gráficas y audiovisuales de punta a punta (Photoshop, Illustrator, Premiere, CapCut, Canva). Comunicación institucional en la Biblioteca Municipal del Cusco y vocería en Exitosa Noticias (TV y radio). Cursos de marketing digital, community manager, TikTok, copy y storytelling. Inglés B1 (programa acelerado completo, 7 meses) y quechua. Lista para gestionar redes, campañas y cobertura — y para sostener la imagen de una clínica frente al paciente local y al visitante."
    ),
    heading("Experiencia"),
    job_title("Cofundadora y CMO", "Cusco · 2023 – presente"),
    org_line("ADIS (Publicadis · Buscadis)"),
    bullet("Defino posicionamiento, tono de marca y estrategia de contenido del ecosistema y de los negocios que atendemos."),
    bullet("Planifico y ejecuto campañas: piezas gráficas y audiovisuales, redes, material promocional y reporte básico de resultados."),
    bullet("Gestiono y actualizo redes sociales y plataformas digitales propias y de clientes."),
    bullet("Cobertura de actividades y relación con clientes: del diagnóstico a la publicación."),
    bullet("Eco Terra Lodge: contenido y presencia digital para lodge de turismo en la región."),
    bullet("Corporación Quival (Cusco): marca y catálogo de ferretería y materiales (~510 productos)."),
    bullet("Agril Sur: sitio, catálogo y comunicación comercial."),
    bullet("Villa Chaco Productos (Quillabamba): landing y contenido de marca para chocolate, café y miel de origen."),
    bullet("Cristalimag: presencia digital para taller de vidrios y aluminio."),
    job_title("Comunicaciones y relaciones públicas", "sep 2023 – feb 2024"),
    org_line("Biblioteca Municipal del Cusco “Gustavo Pérez Ocampo”"),
    bullet("Fotografía oficial, diseño gráfico y visibilidad en redes de una institución pública."),
    bullet("Protocolo y organización de eventos institucionales — el mismo rigor de autorizaciones y tono que pide una clínica."),
    job_title("Reportera y locutora (prácticas preprofesionales)", "Cusco · 2023"),
    org_line("Exitosa Noticias — TV y radio"),
    bullet("Investigación, redacción y presentación de reportajes. Vocería en vivo: cámara, plazos, precisión."),
    bullet("Sirve para cobertura de actividades institucionales y para ser cara de marca, no solo editora de piezas."),
    job_title("Responsable de estrategias de contenido", "2023 – 2024"),
    org_line("Valley Camp Peru"),
    bullet("Contenido para ONG con audiencia internacional: storytelling, foto, video y comunidad."),
    heading("Formación"),
    p_style(
        run("Bachiller en Ciencias de la Comunicación", 21, bold=True)
        + run(" — Universidad Nacional de San Antonio Abad del Cusco (UNSAAC), 2019 – 2024.", 21),
        after=60,
        line=252,
    ),
    body(
        "Certificado de idiomas quechua — Instituto de Idiomas de la UNSAAC. · Curso de operador de computadoras.",
        after=60,
        align="left",
    ),
    heading("Certificaciones y formación complementaria"),
    p_style(
        run("Platzi: ", 21, bold=True)
        + run(
            "Marketing digital · Marketing para startups · Community manager · Copywriting para one page web · Storytelling para negocios · Creación de contenido en TikTok · Creación de contenido para marca personal · Optimización de estrategias de marca en TikTok.",
            21,
        ),
        after=60,
        line=252,
        align="both",
    ),
    bullet("Storytelling AI for Change — Embajada de los Estados Unidos de América & ICPNA Cusco."),
    bullet("Hackatón FemLab — UTEC Ventures."),
    bullet("Diploma del Ministerio de Trabajo y Promoción del Empleo otorgado al emprendimiento en la región Cusco."),
    heading("Participación"),
    body(
        "Jóvenes que transforman — Cámara de Comercio de Cusco. · Mujeres que inspiran — Universidad Continental. · Google AI junto con la UPC.",
        align="left",
    ),
    heading("Idiomas"),
    body(
        "Español (nativo) · Quechua (certificado UNSAAC) · Inglés B1 — programa acelerado completo, 7 meses",
        align="left",
    ),
    heading("Herramientas"),
    body(
        "Photoshop · Illustrator · Premiere Pro · CapCut · Canva · fotografía · redes · copy · calendario editorial · reporte de campañas",
        align="left",
    ),
]

document = f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    {"".join(paras)}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="720" w:right="850" w:bottom="720" w:left="850"/>
    </w:sectPr>
  </w:body>
</w:document>
"""

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("[Content_Types].xml", content_types)
    z.writestr("_rels/.rels", rels)
    z.writestr("word/_rels/document.xml.rels", doc_rels)
    z.writestr("word/document.xml", document)
    z.writestr("word/styles.xml", styles)
    z.writestr("docProps/core.xml", core)
    z.writestr("docProps/app.xml", app)

print("Wrote", OUT, os.path.getsize(OUT), "bytes")
try:
    os.makedirs(os.path.dirname(DOWNLOADS), exist_ok=True)
    with open(OUT, "rb") as src, open(DOWNLOADS, "wb") as dst:
        dst.write(src.read())
    print("Copied to", DOWNLOADS)
except OSError as e:
    print("Downloads copy skipped:", e)
