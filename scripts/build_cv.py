#!/usr/bin/env python3
"""Build the ATS-optimized enterprise engineering CV for Tariq Jameel.

Monochrome, single-page, Helvetica-based resume in the classic Swiss /
technical style. No colored accents, no KPI boxes, no decorative icons —
pure typographic hierarchy that ATS parsers and recruiting screens handle
cleanly.

Usage:
    python3 scripts/build_cv.py

Requires:
    pip install reportlab

Output:
    public/assets/docs/Tariq-Jameel-CV.pdf   (the exact file every "Download CV"
                                              button on the portfolio links to)
"""

from __future__ import annotations

import os
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas as _canvas
from reportlab.platypus import (
    Frame,
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)
from reportlab.platypus.doctemplate import (
    BaseDocTemplate,
    PageTemplate,
    _doNothing,
)

# --------------------------------------------------------------------------
# Palette — strictly monochrome print
# --------------------------------------------------------------------------
INK = HexColor("#111111")        # primary text
INK_DEEP = HexColor("#000000")   # name / section headings
MUTED = HexColor("#333333")      # secondary metadata
RULE = HexColor("#CCCCCC")       # 0.5pt section dividers
PAGE_BG = HexColor("#FFFFFF")

OUTPUT = Path(__file__).resolve().parent.parent / "public" / "assets" / "docs" / "Tariq-Jameel-CV.pdf"

# --------------------------------------------------------------------------
# Typography — Helvetica (classic Swiss/technical proportions, base-14)
# --------------------------------------------------------------------------
BODY_SIZE = 8.4
BODY_LEADING = 10.1
MARGIN = 0.5 * inch  # 0.5in — inside the 0.45–0.55in spec window


def _styles() -> dict[str, ParagraphStyle]:
    s: dict[str, ParagraphStyle] = {}

    s["name"] = ParagraphStyle(
        "name",
        fontName="Helvetica-Bold",
        fontSize=16,
        leading=18,
        textColor=INK_DEEP,
        charSpace=0.4,
        spaceAfter=1.2,
    )
    s["title"] = ParagraphStyle(
        "title",
        fontName="Helvetica-Bold",
        fontSize=9.4,
        leading=11.2,
        textColor=INK,
        spaceAfter=2,
    )
    s["meta"] = ParagraphStyle(
        "meta",
        fontName="Helvetica",
        fontSize=7.9,
        leading=9.8,
        textColor=MUTED,
        alignment=TA_LEFT,
    )
    s["section"] = ParagraphStyle(
        "section",
        fontName="Helvetica-Bold",
        fontSize=9.8,
        leading=11.4,
        textColor=INK_DEEP,
        charSpace=0.7,
        spaceBefore=0.6,
        spaceAfter=1.8,
    )
    s["skill"] = ParagraphStyle(
        "skill",
        fontName="Helvetica",
        fontSize=BODY_SIZE,
        leading=BODY_LEADING,
        textColor=INK,
        spaceAfter=0.7,
    )
    s["role"] = ParagraphStyle(
        "role",
        fontName="Helvetica-Bold",
        fontSize=9.2,
        leading=10.8,
        textColor=INK_DEEP,
    )
    s["date"] = ParagraphStyle(
        "date",
        fontName="Helvetica",
        fontSize=8.4,
        leading=10.8,
        textColor=MUTED,
        alignment=TA_RIGHT,
    )
    s["org"] = ParagraphStyle(
        "org",
        fontName="Helvetica-Oblique",
        fontSize=8.4,
        leading=10.2,
        textColor=MUTED,
        spaceAfter=1.0,
    )
    s["bullet"] = ParagraphStyle(
        "bullet",
        fontName="Helvetica",
        fontSize=BODY_SIZE,
        leading=BODY_LEADING,
        textColor=INK,
        leftIndent=10,
        bulletIndent=0.5,
        bulletFontName="Helvetica",
        bulletFontSize=BODY_SIZE,
        spaceAfter=0.8,
    )
    s["project"] = ParagraphStyle(
        "project",
        fontName="Helvetica-Bold",
        fontSize=9.0,
        leading=10.6,
        textColor=INK_DEEP,
        spaceBefore=1.2,
        spaceAfter=0.5,
    )
    s["stack"] = ParagraphStyle(
        "stack",
        fontName="Helvetica",
        fontSize=7.9,
        leading=9.4,
        textColor=MUTED,
        spaceAfter=0.9,
    )
    s["edu_degree"] = ParagraphStyle(
        "edu_degree",
        fontName="Helvetica-Bold",
        fontSize=9.2,
        leading=10.8,
        textColor=INK_DEEP,
    )
    s["edu_meta"] = ParagraphStyle(
        "edu_meta",
        fontName="Helvetica",
        fontSize=8.4,
        leading=10.2,
        textColor=MUTED,
    )
    return s


def _rule(width: float = 540, thickness: float = 0.5) -> HRFlowable:
    return HRFlowable(
        width=width,
        thickness=thickness,
        color=RULE,
        spaceBefore=0.8,
        spaceAfter=2.4,
        lineCap="square",
    )


def _section(title: str, st: dict[str, ParagraphStyle]) -> list:
    return [Paragraph(title.upper(), st["section"]), _rule()]


def _bullet(text: str, st: dict[str, ParagraphStyle]) -> Paragraph:
    return Paragraph(text, st["bullet"], bulletText="\u2022")


class _TightFrameDoc(SimpleDocTemplate):
    """SimpleDocTemplate with zero Frame padding.

    reportlab's default Frame adds 6pt of padding on every side, which would
    push the text block out to 0.583in from the page edge and shrink the
    measure to 528pt. Zeroing the padding keeps the printed text exactly on
    the 0.5in margin and gives the full 540pt line measure.
    """

    def build(self, flowables, onFirstPage=None, onLaterPages=None, canvasmaker=None):
        onFirstPage = _doNothing if onFirstPage is None else onFirstPage
        onLaterPages = _doNothing if onLaterPages is None else onLaterPages
        canvasmaker = _canvas.Canvas if canvasmaker is None else canvasmaker

        self._calc()
        frame = Frame(
            self.leftMargin,
            self.bottomMargin,
            self.width,
            self.height,
            id="normal",
            leftPadding=0,
            rightPadding=0,
            topPadding=0,
            bottomPadding=0,
        )
        self.addPageTemplates(
            [
                PageTemplate(
                    id="First", frames=frame, onPage=onFirstPage, pagesize=self.pagesize
                ),
                PageTemplate(
                    id="Later", frames=frame, onPage=onLaterPages, pagesize=self.pagesize
                ),
            ]
        )
        BaseDocTemplate.build(self, flowables, canvasmaker=canvasmaker)


def build() -> Path:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    st = _styles()

    doc = _TightFrameDoc(
        str(OUTPUT),
        pagesize=LETTER,
        leftMargin=MARGIN,
        rightMargin=MARGIN,
        topMargin=MARGIN,
        bottomMargin=MARGIN,
        title="Tariq Jameel — Computer Engineer | Full-Stack & Python Developer | Founder, SyscallAegis Labs & Co-Founder, xSypher",
        author="Tariq Jameel",
        subject="Engineering resume — Full-Stack Product & Linux/Python Defensive Security",
    )

    avail = LETTER[0] - 2 * MARGIN  # 540pt at 0.5in margins
    story: list = []

    # ------------------------------------------------------------------
    # Header
    # ------------------------------------------------------------------
    story.append(Paragraph("TARIQ JAMEEL", st["name"]))
    story.append(
        Paragraph(
            "Computer Engineer | Full-Stack &amp; Python Developer | Founder, SyscallAegis Labs &amp; Co-Founder, xSypher",
            st["title"],
        )
    )
    meta_row = (
        "Peshawar, KP, Pakistan &nbsp;•&nbsp; "
        '<a href="mailto:jameeltariq014@gmail.com" color="#333333">jameeltariq014@gmail.com</a>'
        " &nbsp;•&nbsp; "
        '<a href="https://linkedin.com/in/tariq-jameel-dev" color="#333333">linkedin.com/in/tariq-jameel-dev</a>'
        " &nbsp;•&nbsp; "
        '<a href="https://github.com/tariq-jameel-2024" color="#333333">github.com/tariq-jameel-2024</a>'
        " &nbsp;•&nbsp; "
        '<a href="https://xsypher.com" color="#333333">xsypher.com</a>'
    )
    story.append(Paragraph(meta_row, st["meta"]))
    story.append(_rule(width=avail, thickness=0.75))
    story.append(Spacer(1, 2))

    # ------------------------------------------------------------------
    # Technical Skills
    # ------------------------------------------------------------------
    story += _section("Technical Skills", st)
    skills = [
        (
            "Languages",
            "Python 3, JavaScript (ES6+), TypeScript, C++, HTML5, CSS3, SQL",
        ),
        (
            "Frontend &amp; WebGL",
            "React 19, Next.js, Tailwind CSS, Three.js (r128), responsive UI/UX, dark/light theme systems",
        ),
        (
            "Backend &amp; Databases",
            "FastAPI, Python 3 stdlib (http.server), REST APIs, PostgreSQL, Supabase, Apps Script, CSV/JSON",
        ),
        (
            "Cybersecurity &amp; Systems",
            "Linux Internals, Host &amp; Syscall Telemetry, Python Defensive Tooling, Container Security, GitHub Actions CI",
        ),
        (
            "Testing &amp; DevOps",
            "Kali Linux, RBAC, SHA-256 checksum verification, unittest, Git &amp; GitHub, GitHub Pages, Vercel, Render",
        ),
    ]
    for label, items in skills:
        story.append(
            Paragraph(f'<font name="Helvetica-Bold">{label}:</font>  {items}', st["skill"])
        )
    story.append(Spacer(1, 2))

    # ------------------------------------------------------------------
    # Professional Experience (reverse-chronological)
    # ------------------------------------------------------------------
    story += _section("Professional Experience", st)

    def experience(role: str, date: str, org: str, bullets: list[str]) -> None:
        head = Table(
            [[Paragraph(role, st["role"]), Paragraph(date, st["date"])]],
            colWidths=[avail * 0.72, avail * 0.28],
        )
        head.setStyle(
            TableStyle(
                [
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                    ("TOPPADDING", (0, 0), (-1, -1), 0),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ]
            )
        )
        story.append(head)
        story.append(Paragraph(org, st["org"]))
        for b in bullets:
            story.append(_bullet(b, st))
        story.append(Spacer(1, 1.5))

    experience(
        "Founder &amp; Lead Developer &mdash; SyscallAegis Labs",
        "2026 &ndash; Present",
        'Open Source &middot; syscall-aegis GitHub organization &middot; <a href="https://github.com/syscall-aegis/syscallaegis-labs" color="#333333">github.com/syscall-aegis/syscallaegis-labs</a>',
        [
            "Engineered a Python Linux runtime security and host telemetry probe (aegis-probe.py) under the SyscallAegis open-source organization to monitor process execution, privilege boundaries, and syscall-level anomalies.",
            "Enforced automated GitHub Actions verification workflows, structured JSON event output, and strict secret-redaction checks for zero sensitive data exposure.",
        ],
    )
    experience(
        "Co-Founder &amp; Editor-in-Chief",
        "Oct 2026 &ndash; Present",
        "xSypher &mdash; Independent Technology Publication (xsypher.com) &middot; Remote",
        [
            "Co-founded an independent technology publication; own systems architecture, cloud infrastructure, and production AI benchmark research.",
            "Direct technical editorial on CVE analysis and threat intelligence; verify claims against primary vulnerability sources before release.",
        ],
    )
    experience(
        "Full-Stack Developer (Freelance)",
        "Oct 2026 &ndash; Present",
        "Independent &middot; Peshawar, KP, Pakistan &middot; Remote",
        [
            "Design and ship production full-stack systems with Next.js, React 19, TypeScript, FastAPI, and PostgreSQL/Supabase, including LLM API integrations.",
            "Deliver client sites on GitHub Pages and Vercel with automated Google Sheets integrations and server-validated contact workflows.",
        ],
    )
    experience(
        "Full-Stack Development Intern",
        "Dec 2026",
        "Swynex Technologies &middot; Zero-dependency recruitment system",
        [
            "Architected a zero-dependency Python 3 recruitment portal implementing role-based access control (RBAC), SHA-256 input checksum validation, and deterministic <font name=\"Helvetica-Oblique\">open &rarr; pending &rarr; closed</font> state transitions.",
            "Delivered QA documentation and validation CSV exports verified by a 6/6 automated <font name=\"Helvetica-Oblique\">unittest</font> suite.",
        ],
    )
    experience(
        "Python Programming Intern",
        "Dec 2026",
        "CodeAlpha &middot; Verified modular Python deliverables (34/34 automated tests)",
        [
            "Built modular Python 3 stdlib tools with dual Web UI and CLI execution modes, verified by 34/34 automated <font name=\"Helvetica-Oblique\">unittest</font> checks across deliverables.",
            "Engineered a Stock Portfolio Tracker with CSV/TXT export pipelines (18/18 tests) and a rule-based chatbot with deterministic response logic (16/16 tests).",
        ],
    )

    # ------------------------------------------------------------------
    # Selected Engineering Projects
    # ------------------------------------------------------------------
    story += _section("Selected Engineering Projects", st)

    def project(title: str, stack: str, links: str, bullets: list[str]) -> None:
        story.append(Paragraph(title, st["project"]))
        story.append(Paragraph(f"{stack} &nbsp;&mdash;&nbsp; {links}", st["stack"]))
        for b in bullets:
            story.append(_bullet(b, st))
        story.append(Spacer(1, 0.8))

    project(
        "LifeCare Academy &mdash; Health &amp; Safety Consultancy Platform",
        "Next.js &middot; TypeScript &middot; HTML/CSS/JS &middot; Vercel",
        '<a href="https://lifecareacademy.vercel.app" color="#333333">https://lifecareacademy.vercel.app</a> &middot; '
        '<a href="https://github.com/tariq-jameel-2024/lifecareacademy" color="#333333">repo</a>',
        [
            "Built the production training platform for OTHM, IOSH, OSHA, AOSH, and NEBOSH IGC programs &mdash; structured course catalog, admission inquiry workflow, and consultation booking on a Next.js + TypeScript codebase deployed on Vercel.",
        ],
    )
    project(
        'Venture Pakistan ("Travel with Tariq") &mdash; Travel Planning App',
        "React 19 &middot; TypeScript &middot; Tailwind CSS v4 &middot; PostgreSQL/Supabase",
        '<a href="https://tariq-jameel-2024.github.io/venture-pakistan/" color="#333333">https://tariq-jameel-2024.github.io/venture-pakistan/</a> &middot; '
        '<a href="https://github.com/tariq-jameel-2024/venture-pakistan" color="#333333">repo</a>',
        [
            "Architected an interactive trip builder and deterministic group cost estimator over a PostgreSQL/Supabase data layer, with WhatsApp booking handoff and the Sigma AI travel concierge.",
        ],
    )
    project(
        "Gymnova &mdash; 3D Fitness &amp; Booking Automation Platform",
        "Three.js r128 &middot; Tailwind CSS &middot; Google Apps Script &middot; GitHub Pages",
        '<a href="https://tariq-jameel-2024.github.io/gymnova/" color="#333333">https://tariq-jameel-2024.github.io/gymnova/</a> &middot; '
        '<a href="https://github.com/tariq-jameel-2024/gymnova" color="#333333">repo</a>',
        [
            "Engineered a zero-build 3D platform with a Three.js hero scene and a CORS-safe Apps Script webhook pipeline: live Google Sheets booking capture, 8:00 AM PKT automated email reports, and 1-click WhatsApp reminders.",
        ],
    )
    project(
        "Zero-Dependency Recruitment Portal &amp; Modular Python Suite",
        "Python 3 stdlib &middot; http.server &middot; RBAC &middot; unittest",
        '<a href="https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo" color="#333333">https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo</a>',
        [
            "Delivered an RBAC recruitment portal with SHA-256 checksum input verification and strict state-machine transitions, plus a stock tracker and dual UI/CLI chatbot &mdash; 40/40 automated <font name=\"Helvetica-Oblique\">unittest</font> checks, zero external packages.",
        ],
    )

    # ------------------------------------------------------------------
    # Education
    # ------------------------------------------------------------------
    story += _section("Education", st)
    edu_head = Table(
        [
            [
                Paragraph("BS in Computer Engineering", st["edu_degree"]),
                Paragraph("Expected Graduation: 2028", st["date"]),
            ]
        ],
        colWidths=[avail * 0.72, avail * 0.28],
    )
    edu_head.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    story.append(edu_head)
    story.append(
        Paragraph(
            "CECOS University of Information Technology and Emerging Sciences, "
            "Peshawar, Pakistan",
            st["org"],
        )
    )
    story.append(
        Paragraph(
            '<font name="Helvetica-Bold">Focus:</font>  Software Architecture, '
            "Computer Systems, Linux Security.",
            st["edu_meta"],
        )
    )

    # ------------------------------------------------------------------
    # Build + page-count guard
    # ------------------------------------------------------------------
    doc.build(story)

    try:
        import pymupdf  # optional verification dependency

        with pymupdf.open(str(OUTPUT)) as pdf:
            pages = len(pdf)
            links = sum(len(p.get_links()) for p in pdf)
        print(f"Built {OUTPUT} — {pages} page(s), {links} link annotation(s)")
        if pages > 1:
            raise SystemExit(f"ERROR: CV spilled to {pages} pages; tighten content.")
    except ImportError:
        print(f"Built {OUTPUT} (install pymupdf for page-count verification)")

    return OUTPUT


if __name__ == "__main__":
    build()
