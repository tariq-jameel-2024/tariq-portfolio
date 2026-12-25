"use client";

import { useEffect } from "react";

// Port of the architecture bento switcher from js/main.js. The markup stays
// server-rendered (including the reveal classes); this island only updates the
// panel contents and tab styles, building every node with DOM APIs.

const archData = {
  web3d: {
    title: "MODULAR 3D FRONTEND ENGINE",
    desc: "Zero-build static architecture combining GPU-accelerated Three.js r128 scenes, responsive Tailwind CSS layouts, and persistent dark/light theme preferences for instant GitHub Pages loading.",
    tags: ["#ThreeJS", "#Parallax3D", "#ZeroBuild", "#60FPS"],
    label: "FRONTEND PIPELINE",
    nodes: [
      {
        step: "01",
        name: "Three.js Scene",
        detail: "Custom WebGL geometry & lighting",
      },
      {
        step: "02",
        name: "State & Theme",
        detail: "localStorage persistence + zero flash",
      },
      {
        step: "03",
        name: "GitHub Pages",
        detail: "PR-merged instant edge deployment",
      },
    ],
    code: `// Zero-build responsive 3D & theme bootstrap\nconst theme = safeStorage.get('theme') ?? 'dark';\ninitOrbitalHero({ fpsTarget: 60, parallax: true, theme });`,
  },
  automation: {
    title: "GOOGLE SHEETS & WHATSAPP AUTOMATION",
    desc: "Serverless booking automation using Google Apps Script webhooks with text/plain CORS-safe payloads, offline localStorage fallback, and 8:00 AM Asia/Karachi daily email digests with 1-click WhatsApp reminders.",
    tags: ["#AppsScript", "#Webhooks", "#DailyTrigger", "#WhatsApp"],
    label: "AUTOMATION WORKFLOW",
    nodes: [
      {
        step: "01",
        name: "Booking Form",
        detail: "Client validation + offline cache",
      },
      {
        step: "02",
        name: "doPost(e)",
        detail: "text/plain webhook → Google Sheet",
      },
      {
        step: "03",
        name: "8:00 AM Cron",
        detail: "Email digest + wa.me reminder links",
      },
    ],
    code: `// CORS-safe Google Apps Script webhook dispatch\nfetch(APPS_SCRIPT_URL, {\n  method: 'POST',\n  headers: { 'Content-Type': 'text/plain;charset=utf-8' },\n  body: JSON.stringify(bookingPayload)\n});`,
  },
  python: {
    title: "ZERO-DEPENDENCY PYTHON QA SUITE",
    desc: "Self-contained Python 3 stdlib web servers and CLI apps engineered with strict state-transition validation, role-based access control (RBAC), SHA-256 input verification, and 40+ automated unittest checks.",
    tags: ["#Python3", "#stdlibOnly", "#RBAC", "#unittest"],
    label: "BACKEND & QA VERIFICATION",
    nodes: [
      {
        step: "01",
        name: "http.server",
        detail: "Dual Web UI + CLI execution mode",
      },
      {
        step: "02",
        name: "RBAC Guard",
        detail: "recruiter vs viewer transition rules",
      },
      {
        step: "03",
        name: "QA Runner",
        detail: "40/40 automated unittest assertions",
      },
    ],
    code: `$ python3 -m unittest discover -s tests -v\nRan 40 tests in 0.14s — OK (Swynex 6/6, Chatbot 16/16, Stocks 18/18)`,
  },
  syscallaegis: {
    title: "LINUX RUNTIME TELEMETRY PROBE",
    desc: "Open-source defensive telemetry probe under the syscall-aegis GitHub organization — modular Python (tools/aegis-probe.py) using Linux kernel/procfs and syscall observability to audit process boundaries with zero-secret-leakage redaction, deterministic JSON output, and GitHub Actions CI verification.",
    tags: ["#Python3", "#LinuxInternals", "#SyscallTelemetry", "#GitHubActions"],
    label: "DEFENSIVE TELEMETRY PIPELINE",
    nodes: [
      {
        step: "01",
        name: "Process Boundary Audit",
        detail: "procfs + syscall observability",
      },
      {
        step: "02",
        name: "Redaction Engine",
        detail: "zero-sensitive-token log sanitization",
      },
      {
        step: "03",
        name: "CI Verification",
        detail: "unittest + deterministic JSON telemetry",
      },
    ],
    code: `$ python3 tools/aegis-probe.py --redact --json\n{"event":"execve","pid":4217,"origin":"container","anomaly":true,"redacted":true,"secrets":0}`,
  },
} as const;

type ArchKey = keyof typeof archData;

function buildNode(node: { step: string; name: string; detail: string }) {
  const card = document.createElement("div");
  card.className =
    "p-4 rounded-xl border border-theme bg-white/[0.02] hover:border-lime-400/50 transition-colors";
  const step = document.createElement("span");
  step.className = "font-mono text-[10px] text-lime-400";
  step.textContent = node.step;
  const name = document.createElement("p");
  name.className = "mt-1 font-semibold text-xs text-main";
  name.textContent = node.name;
  const detail = document.createElement("p");
  detail.className = "mt-1 text-[11px] text-sub";
  detail.textContent = node.detail;
  card.append(step, name, detail);
  return card;
}

export default function ArchitectureExplorer() {
  useEffect(() => {
    const archTitle = document.getElementById("archTitle");
    const archDesc = document.getElementById("archDesc");
    const archTags = document.getElementById("archTags");
    const archHeaderLabel = document.getElementById("archHeaderLabel");
    const archNodes = document.getElementById("archNodes");
    const archCode = document.getElementById("archCode");
    const archReady = Boolean(
      archTitle &&
        archDesc &&
        archTags &&
        archHeaderLabel &&
        archNodes &&
        archCode,
    );

    function renderArch(key: ArchKey, animate: boolean) {
      if (!archReady) return;
      const d = archData[key];
      if (!d) return;
      archTitle!.textContent = d.title;
      archDesc!.textContent = d.desc;
      archHeaderLabel!.textContent = d.label;
      archTags!.replaceChildren(
        ...d.tags.map((tag) => {
          const span = document.createElement("span");
          span.textContent = tag;
          return span;
        }),
      );
      archNodes!.replaceChildren(...d.nodes.map(buildNode));
      archCode!.textContent = d.code;
      if (animate) {
        [archTitle, archDesc, archNodes, archCode].forEach((el) => {
          el!.classList.remove("arch-swap");
          void (el as HTMLElement).offsetWidth;
          el!.classList.add("arch-swap");
        });
      }
    }
    renderArch("web3d", false);

    const tabs = Array.from(
      document.querySelectorAll<HTMLElement>(".arch-tab"),
    );
    const cleanups: Array<() => void> = [];
    tabs.forEach((tab) => {
      const onClick = () => {
        tabs.forEach((t) => {
          t.classList.remove("bg-lime-400", "text-black", "font-semibold");
          t.classList.add("border", "border-theme", "text-sub");
        });
        tab.classList.add("bg-lime-400", "text-black", "font-semibold");
        tab.classList.remove("border", "border-theme", "text-sub");
        renderArch((tab.getAttribute("data-arch") as ArchKey) || "web3d", true);
      };
      tab.addEventListener("click", onClick);
      cleanups.push(() => tab.removeEventListener("click", onClick));
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
