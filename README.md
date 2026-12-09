# Accessible Component Fundamentals

This repository contains the React + TypeScript implementation for the **Accessible component fundamentals** assignment, including three custom W3C ARIA Authoring Practices Guide (APG) components built from scratch and a comparison against `shadcn/ui` (Radix UI primitives).

## Repository Structure

- `playground/Modal.tsx` — Custom W3C ARIA modal dialog (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`, `Escape` key handling, `Tab`/`Shift+Tab` focus trap, background scroll lock, and trigger focus restoration).
- `playground/Tabs.tsx` — Custom W3C ARIA tabs widget (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby`, roving `tabindex`, and `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation).
- `playground/Disclosure.tsx` — Custom W3C ARIA disclosure widget (`aria-expanded`, `aria-controls`, native `<button>` `Enter`/`Space` keyboard support).
- `playground/NOTES.md` — Detailed architectural and accessibility gap analysis comparing the custom `playground/` components against `shadcn/ui`'s Radix-backed `Dialog` and `Tabs` components.
- `components/ui/dialog.tsx` & `components/ui/tabs.tsx` — Standard `shadcn/ui` Radix-backed Dialog and Tabs components.

## Comparison Summary (`playground/NOTES.md`)

See [`playground/NOTES.md`](./playground/NOTES.md) for a breakdown of production gaps in custom ARIA implementations, including portal rendering (`ReactDOM.createPortal`), hiding background DOM nodes from screen readers (`aria-hidden` / `inert`), collision-safe `useId()` generation, vertical/RTL orientation and manual activation modes for tabs, and exit animation / unmount timing.
