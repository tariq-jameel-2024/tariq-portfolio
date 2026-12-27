#!/usr/bin/env python3
"""Build the ATS-optimized CV for Tariq Jameel.

Monochrome, single-page, Helvetica-based resume in a clean Swiss/technical
style. No decorative icons — strong typographic hierarchy that ATS parsers
and recruiters handle cleanly.

Usage:
    python3 scripts/build_cv.py

Requires:
    pip install reportlab

Output:
    public/assets/docs/Tariq-Jameel-CV.pdf
"""

from __future__ import annotations

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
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
from reportlab.platypus.doctemplate import BaseDocTemplate, PageTemplate, _doNothing

INK = HexColor("#111111")
INK_DEEP = HexColor("#000000")
MUTED = HexColor("#333333")
RULE = HexColor("#CCCCCC")
PAGE_BG = HexColor("#FFFFFF")

OUTPUT = (
    Path(__file__).resolve().parent.parent
    / "public"
    / "assets"
    / "docs"
    / "Tariq-Jameel-CV.pdf"
)

BODY_SIZE = 8.1
BODY_LEADING = 9.5
MARGIN = 0.47 * inch


def _styles() -> dict[str, ParagraphStyle]:
    s: dict[str, ParagraphStyle] = {}
    s["name"] = ParagraphStyle(
        "name",
        fontName="Helvetica-Bold",
        fontSize=16,
        leading=18,
        textColor=INK_DEEP,
        charSpace=0.3,
        spaceAfter=1.2,
    )
    s["title"] = ParagraphStyle(
        "title",
        fontName="Helvetica-Bold",
        fontSize=9.2,
        leading=11,
        textColor=INK,
        spaceAfter=2,
    )
    s["meta"] = ParagraphStyle(
        "meta",
        fontName="Helvetica",
        fontSize=7.6,
        leading=9.4,
        textColor=MUTED,
    )
    s["section"] = ParagraphStyle(
        "section",
        fontName="Helvetica-Bold",
        fontSize=9.3,
        leading=10.6,
        textColor=INK_DEEP,
        charSpace=0.7,
        spaceBefore=0.2,
        spaceAfter=1.2,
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
        fontSize=9.0,
        leading=10.6,
        textColor=INK_DEEP,
    )
    s["date"] = ParagraphStyle(
        "date",
        fontName="Helvetica",
        fontSize=8.2,
        leading=10.6,
        textColor=MUTED,
        alignment=TA_RIGHT,
    )
    s["org"] = ParagraphStyle(
        "org",
        fontName="Helvetica-Oblique",
        fontSize=8.2,
        leading=9.8,
        textColor=MUTED,
        spaceAfter=0.8,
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
        spaceAfter=0.6,
    )
    s["project"] = ParagraphStyle(
        "project",
        fontName="Helvetica-Bold",
        fontSize=8.6,
        leading=10.0,
        textColor=INK_DEEP,
        spaceBefore=0.6,
        spaceAfter=0.2,
    )
    s["stack"] = ParagraphStyle(
        "stack",
        fontName="Helvetica",
        fontSize=7.5,
        leading=8.8,
        textColor=MUTED,
        spaceAfter=0.4,
    )
    s["edu_degree"] = ParagraphStyle(
        "edu_degree",
        fontName="Helvetica-Bold",
        fontSize=9.0,
        leading=10.6,
        textColor=INK_DEEP,
    )
    s["edu_meta"] = ParagraphStyle(
        "edu_meta",
        fontName="Helvetica",
        fontSize=8.2,
        leading=9.8,
        textColor=MUTED,
    )
    return s


def _rule(width: float = 540, thickness: float = 0.5) -> HRFlowable:
    return HRFlowable(
        width=width,
        thickness=thickness,
        color=RULE,
        spaceBefore=0.5,
        spaceAfter=1.6,
        lineCap="square",
    )


def _section(title: str, st: dict[str, ParagraphStyle]) -> list:
    return [Paragraph(title.upper(), st["section"]), _rule()]


def _bullet(text: str, st: dict[str, ParagraphStyle]) -> Paragraph:
    return Paragraph(text, st["bullet"], bulletText="\u2022")


class _TightFrameDoc(SimpleDocTemplate):
    """SimpleDocTemplate with zero Frame padding for exact margins."""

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
        title="Tariq Jameel — Computer Engineer | Full-Stack Product Engineering & Linux/AI Systems Security",
        author="Tariq Jameel",
        subject="Resume — Computer Engineer, Full-Stack Product Engineering, Linux & AI Systems Security",
    )

    avail = LETTER[0] - 2 * MARGIN
    story: list = []

    # Header
    story.append(Paragraph("TARIQ JAMEEL", st["name"]))
    story.append(
        Paragraph(
            "Computer Engineer | Full-Stack Product Engineering &amp; Linux/AI Systems Security",
            st["title"],
        )
    )
    meta_row = (
        "Peshawar, KP, Pakistan &nbsp;•&nbsp; "
        '<a href="mailto:tariqjameel@xsypher.com" color="#333333">tariqjameel@xsypher.com</a>'
        " &nbsp;•&nbsp; "
        '<a href="https://tariqjameel-dev.vercel.app" color="#333333">tariqjameel-dev.vercel.app</a>'
        " &nbsp;•&nbsp; "
        '<a href="https://linkedin.com/in/tariq-jameel-dev" color="#333333">linkedin.com/in/tariq-jameel-dev</a>'
        " &nbsp;•&nbsp; "
        '<a href="https://github.com/tariq-jameel-2024" color="#333333">github.com/tariq-jameel-2024</a>'
        "<br/>"
        '<a href="https://xsypher.com" color="#333333">xsypher.com</a>'
        " &nbsp;•&nbsp; "
        '<a href="https://syscall-aegis.github.io/syscallaegis-labs/" color="#333333">syscall-aegis.github.io/syscallaegis-labs</a>'
    )
    story.append(Paragraph(meta_row, st["meta"]))
    story.append(_rule(width=avail, thickness=0.75))
    story.append(Spacer(1, 1.0))

    # Core Technical Stack
    story += _section("Core Technical Stack", st)
    story.append(
        Paragraph(
            "<font name=\"Helvetica-Bold\">Core Stack:</font>  "
            "Python, TypeScript, Next.js, React, Linux Kernel / eBPF, Docker, PostgreSQL, Seccomp, Git/CI-CD",
            st["skill"],
        )
    )
    story.append(
        Paragraph(
            "<font name=\"Helvetica-Bold\">Also:</font>  "
            "FastAPI, Three.js (r128), Tailwind CSS, Supabase, REST APIs, GitHub Actions, Vercel, GitHub Pages, unittest, RBAC, SHA-256 verification",
            st["skill"],
        )
    )
    story.append(Spacer(1, 2))

    # Leadership & Featured Engineering Experience
    story += _section("Leadership &amp; Featured Engineering Experience", st)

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
        story.append(Spacer(1, 0.8))

    experience(
        "Co-Founder &amp; Editor-in-Chief &mdash; xSypher",
        "Oct 2026 &ndash; Present",
        'xSypher &middot; Independent Technology &amp; Security Publication &middot; <a href="https://xsypher.com" color="#333333">xsypher.com</a>',
        [
            "Co-architected the independent technology &amp; security publication platform; authored deep-dive technical audits on AI agent sandbox containment, local 30B LLM VRAM benchmarking, and self-hosted PostgreSQL + PgBouncer latency optimization (914ms to 2ms p95).",
        ],
    )
    experience(
        "Creator &mdash; SyscallAegis Labs",
        "2026 &ndash; Present",
        'SyscallAegis Labs &middot; Open-source Linux security research &middot; <a href="https://syscall-aegis.github.io/syscallaegis-labs/" color="#333333">syscall-aegis.github.io/syscallaegis-labs</a>',
        [
            "Built an open-source Linux kernel telemetry and Python runtime defense suite featuring 6 defensive CLI security modules and 8 reproducible eBPF, Docker hardening, <font name=\"Courier\">/proc</font> forensics, and seccomp labs.",
        ],
    )
    experience(
        "Full-Stack Developer (Freelance)",
        "Oct 2026 &ndash; Present",
        "Independent &middot; Peshawar, KP, Pakistan &middot; Remote",
        [
            "Ship production full-stack systems with Next.js, React 19, TypeScript, FastAPI, and PostgreSQL/Supabase; deliver client sites on GitHub Pages/Vercel with validated workflows and automation.",
        ],
    )
    experience(
        "Full-Stack Development Intern",
        "Dec 2026",
        "Swynex Technologies &middot; Zero-dependency recruitment system",
        [
            "Architected a zero-dependency Python 3 recruitment portal implementing RBAC, SHA-256 checksum validation, and deterministic <font name=\"Helvetica-Oblique\">open &rarr; pending &rarr; closed</font> state transitions.",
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

    # Selected Engineering Projects
    story += _section("Selected Engineering Projects", st)

    def project(title: str, stack: str, links: str, bullets: list[str]) -> None:
        story.append(Paragraph(title, st["project"]))
        story.append(Paragraph(f"{stack} &nbsp;&mdash;&nbsp; {links}", st["stack"]))
        for b in bullets:
            story.append(_bullet(b, st))
        story.append(Spacer(1, 0.2))

    project(
        "xSypher &mdash; Independent Technology &amp; Security Publication Platform",
        "Next.js &middot; TypeScript &middot; PostgreSQL &middot; Docker &middot; PgBouncer &middot; Cloudflare R2 &middot; RSS/SEO",
        '<a href="https://xsypher.com" color="#333333">xsypher.com</a>',
        [
            "Co-architected and engineered the full-stack newsroom and technical publishing platform (xsypher.com), optimizing self-hosted PostgreSQL + PgBouncer query latency from 914ms to 2ms p95 and automating structured RSS/SEO delivery.",
        ],
    )
    project(
        "SyscallAegis Labs &mdash; Linux Kernel Telemetry &amp; Runtime Defense Suite",
        "Python &middot; Linux / eBPF &middot; Docker &middot; Seccomp &middot; GitHub Actions",
        '<a href="https://syscall-aegis.github.io/syscallaegis-labs/" color="#333333">labs/docs</a> &middot; '
        '<a href="https://github.com/syscall-aegis/syscallaegis-labs" color="#333333">repo</a>',
        [
            "Open-source defensive suite with 6 CLI security modules and 8 reproducible labs (eBPF tracing, container hardening, <font name=\"Courier\">/proc</font> forensics, seccomp profiles) with structured JSON output and CI verification.",
        ],
    )
    project(
        "Venture Pakistan &mdash; Travel Planning App",
        "React 19 &middot; TypeScript &middot; Tailwind CSS v4 &middot; PostgreSQL/Supabase",
        '<a href="https://tariq-jameel-2024.github.io/venture-pakistan/" color="#333333">live</a> &middot; '
        '<a href="https://github.com/tariq-jameel-2024/venture-pakistan" color="#333333">repo</a>',
        [
            "Interactive trip builder and deterministic group cost estimator over PostgreSQL/Supabase with WhatsApp booking handoff and AI travel concierge.",
        ],
    )
    project(
        "Gymnova &mdash; 3D Fitness &amp; Booking Automation Platform",
        "Three.js r128 &middot; Tailwind CSS &middot; Google Apps Script &middot; GitHub Pages",
        '<a href="https://tariq-jameel-2024.github.io/gymnova/" color="#333333">live</a> &middot; '
        '<a href="https://github.com/tariq-jameel-2024/gymnova" color="#333333">repo</a>',
        [
            "Zero-build 3D platform with Three.js hero scene and CORS-safe Apps Script pipeline: live Sheets booking capture, automated reports, and WhatsApp reminders.",
        ],
    )

    # Education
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
            "CECOS University of Information Technology and Emerging Sciences, Peshawar, Pakistan",
            st["org"],
        )
    )
    story.append(
        Paragraph(
            '<font name="Helvetica-Bold">Focus:</font>  Software Architecture, Computer Systems, Linux Security.',
            st["edu_meta"],
        )
    )

    # Build + page-count guard
    doc.build(story)

    try:
        import pymupdf  # optional verification dependency

        with pymupdf.open(str(OUTPUT)) as pdf:
            pages = len(pdf)
            links = sum(len(p.get_links()) for p in pdf)
        print(f"Built {OUTPUT} — {pages} page(s), {links} link annotation(s)")
        if pages > 2:
            raise SystemExit(f"ERROR: CV spilled to {pages} pages; tighten content.")
    except ImportError:
        print(f"Built {OUTPUT} (install pymupdf for page-count verification)")

    return OUTPUT


if __name__ == "__main__":
    build()
