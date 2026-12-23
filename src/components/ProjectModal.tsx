"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { projectDetails } from "@/data/projects";
import { trapFocus } from "@/lib/focusTrap";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

// Rebuilt from the original single-page modal markup + main.js behavior:
// triggers, Escape/backdrop close, scroll lock, focus trap and restoration.
export default function ProjectModal() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const openRef = useRef(false);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const lockedRef = useRef(false);
  const previousPathRef = useRef(pathname);

  function setModal(
    shouldOpen: boolean,
    id?: string,
    trigger?: HTMLElement | null,
  ) {
    if (shouldOpen) {
      if (id) setActiveId(id);
      if (openRef.current) return;
      openRef.current = true;
      lastFocusedRef.current =
        trigger ??
        (document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null);
      setOpen(true);
      if (!lockedRef.current) {
        lockScroll();
        lockedRef.current = true;
      }
      return;
    }

    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    if (lockedRef.current) {
      unlockScroll();
      lockedRef.current = false;
    }
    const target = lastFocusedRef.current;
    lastFocusedRef.current = null;
    if (target && document.contains(target)) target.focus();
  }

  // Focus the close button when the dialog opens (original openModal behavior).
  useEffect(() => {
    if (open) closeButtonRef.current?.focus();
  }, [open]);

  // Original full-page navigation resets the modal.
  useEffect(() => {
    if (previousPathRef.current === pathname) return;
    previousPathRef.current = pathname;
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      if (lockedRef.current) {
        unlockScroll();
        lockedRef.current = false;
      }
      lastFocusedRef.current = null;
    }
  }, [pathname]);

  // Click / keyboard triggers (project imagery carries data-project-id).
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-project-id]"),
    );
    const cleanups: Array<() => void> = [];

    elements.forEach((el) => {
      const id = el.getAttribute("data-project-id");
      if (!id) return;
      const onClick = () => setModal(true, id, el);
      el.addEventListener("click", onClick);
      cleanups.push(() => el.removeEventListener("click", onClick));

      if (el.getAttribute("role") === "button") {
        const onKeyDown = (event: KeyboardEvent) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setModal(true, id, el);
          }
        };
        el.addEventListener("keydown", onKeyDown);
        cleanups.push(() => el.removeEventListener("keydown", onKeyDown));
      }
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  // Escape closes the modal first; Tab is trapped inside it.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!openRef.current) return;
      if (event.key === "Escape") {
        setModal(false);
        return;
      }
      if (event.key === "Tab") trapFocus(modalRef.current, event);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Release the lock if this page unmounts while the dialog is open.
  useEffect(() => {
    return () => {
      if (lockedRef.current) {
        unlockScroll();
        lockedRef.current = false;
      }
    };
  }, []);

  const project = activeId ? projectDetails[activeId] : null;
  const caseStudyRows = project
    ? [
        { label: "Problem", value: project.problem },
        { label: "Architecture & Decisions", value: project.architecture },
        { label: "Outcome", value: project.outcome },
      ].filter((row) => row.value)
    : [];

  return (
    <div
      id="projectModal"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(event) => {
        if (event.target === event.currentTarget) setModal(false);
      }}
      className={`fixed inset-0 z-50 items-center justify-center p-4 bg-black/80 backdrop-blur-sm ${
        open ? "flex" : "hidden"
      }`}
    >
      <div className="surface-card rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative max-h-[88vh] overflow-y-auto arch-swap">
        <button
          id="closeProjectModal"
          ref={closeButtonRef}
          type="button"
          aria-label="Close modal"
          onClick={() => setModal(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-full border border-theme flex items-center justify-center text-sub hover:text-main"
        >
          <X className="w-4 h-4" />
        </button>
        <p
          id="modalEyebrow"
          className="text-[11px] font-mono uppercase tracking-[0.2em] text-lime-400"
        >
          {project?.eyebrow ?? ""}
        </p>
        <h3
          id="modalTitle"
          className="mt-2 font-display font-extrabold uppercase text-2xl sm:text-3xl text-main break-words"
        >
          {project?.title ?? ""}
        </h3>
        <p id="modalSummary" className="mt-3 text-sm text-sub leading-relaxed">
          {project?.summary ?? ""}
        </p>
        <div
          id="modalCaseStudy"
          className={`mt-5 pt-5 border-t border-theme ${caseStudyRows.length ? "" : "hidden"}`}
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-main mb-3">
            Engineering Case Study
          </p>
          <dl id="modalCaseStudyList" className="space-y-3">
            {caseStudyRows.map((row) => (
              <div
                key={row.label}
                className="rounded-xl border border-theme surface-secondary p-4"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-400">
                  {row.label}
                </dt>
                <dd className="mt-1.5 text-sm text-sub leading-relaxed break-words">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-5 pt-5 border-t border-theme">
          <p className="text-xs font-semibold uppercase tracking-wider text-main mb-3">
            Key Engineering Highlights
          </p>
          <ul
            id="modalHighlights"
            className="space-y-2 text-sm text-sub list-disc pl-5"
          >
            {project?.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
        <div
          id="modalActions"
          className="mt-6 flex flex-wrap items-center gap-3"
        >
          {project?.links.map((link) => (
            <a
              key={link.href + link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
