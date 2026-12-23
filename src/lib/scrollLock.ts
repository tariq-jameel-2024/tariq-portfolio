// Shared body-scroll lock. The original main.js used a single lock shared by
// the project modal and the TJ AI drawer; a module-level counter preserves
// that behavior across independent React components.

let lockCount = 0;

export function lockScroll(): void {
  if (typeof document === "undefined") return;
  if (lockCount === 0) document.body.style.overflow = "hidden";
  lockCount += 1;
}

export function unlockScroll(): void {
  if (typeof document === "undefined") return;
  if (lockCount === 0) return;
  lockCount -= 1;
  if (lockCount === 0) document.body.style.overflow = "";
}
