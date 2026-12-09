# Custom W3C ARIA Components vs. `shadcn/ui` (Radix UI)

This document compares our from-scratch W3C ARIA components in `playground/` (`Modal.tsx`, `Tabs.tsx`, `Disclosure.tsx`) against the production `shadcn/ui` Radix-backed components in `components/ui/dialog.tsx` and `components/ui/tabs.tsx`.

## 1. Modal / Dialog (`playground/Modal.tsx` vs. `components/ui/dialog.tsx`)

### Portal Rendering (`ReactDOM.createPortal`)
- **Custom `Modal.tsx`**: Renders inline in the component's React tree using `position: fixed`. Parent containers with `overflow: hidden`, `transform`, `filter`, or lower `z-index` stacking contexts can clip or obscure the modal.
- **`shadcn/ui` (`@radix-ui/react-dialog`)**: Uses `DialogPrimitive.Portal` (`ReactDOM.createPortal` into `document.body`), escaping ancestor stacking contexts and clipping containers.

### Hiding Background DOM Nodes from Screen Readers
- **Custom `Modal.tsx`**: Sets `aria-modal="true"` on the dialog, which relies on browser/assistive-technology support, and does not mark background sibling trees as `aria-hidden="true"` or `inert`. In some screen reader + browser combinations, virtual cursor navigation can still reach background elements.
- **`shadcn/ui` (`@radix-ui/react-dialog`)**: Uses `aria-hidden` (via `aria-hidden` / `hideOthers`) on all outside DOM nodes while the modal is open, ensuring screen readers cannot navigate outside the dialog.

### Scroll Locking & Focus Management Edge Cases
- **Custom `Modal.tsx`**: Mutates `document.body.style.overflow = 'hidden'` directly, which does not account for nested dialogs, scrollbar layout shift (`padding-right`), or iOS Safari rubber-band scrolling. Its focus trap queries a static selector list and does not handle Shadow DOM, `inert` subtrees, or dynamically added/removed focusable nodes during open state.
- **`shadcn/ui` (`@radix-ui/react-dialog`)**: Uses `react-remove-scroll` for cross-browser scroll locking with scrollbar compensation and `react-focus-lock` / Radix `FocusScope` for nested dialog stacks and dynamic focusable content.

### Exit Animation & Unmount Timing
- **Custom `Modal.tsx`**: Immediately returns `null` when `isOpen` becomes `false`, making CSS exit animations impossible without additional state machines.
- **`shadcn/ui` (`@radix-ui/react-dialog`)**: Exposes `data-state="open" | "closed"` and delays DOM unmounting until CSS animations/transitions finish (`Presence`).

---

## 2. Tabs (`playground/Tabs.tsx` vs. `components/ui/tabs.tsx`)

### Collision-Safe ID Generation (`useId()`)
- **Custom `Tabs.tsx`**: Uses React 18+ `useId()` to generate a collision-safe `baseId` prefix for `aria-controls` and `aria-labelledby`, avoiding duplicate IDs when multiple `Tabs` instances render on the same page.
- **`shadcn/ui` (`@radix-ui/react-tabs`)**: Also uses collision-safe `useId` internally and automatically wires `id`, `aria-controls`, and `aria-labelledby` across compound components (`TabsTrigger`, `TabsContent`) without requiring a monolithic `items` array prop.

### Orientation (Vertical & RTL) & Activation Modes
- **Custom `Tabs.tsx`**: Only supports horizontal `ArrowLeft`/`ArrowRight` navigation in LTR order and uses automatic activation (focusing a tab immediately selects it).
- **`shadcn/ui` (`@radix-ui/react-tabs`)**:
  - Supports `orientation="horizontal" | "vertical"` (`ArrowUp`/`ArrowDown` for vertical tabs).
  - Supports `dir="ltr" | "rtl"` so `ArrowLeft`/`ArrowRight` reverse naturally in RTL layouts.
  - Supports `activationMode="automatic" | "manual"` (in manual mode, arrow keys move focus while `Enter`/`Space` activates the tab, which is recommended when tab panels trigger expensive network requests).

### Compound Component Composition & Exit Animations
- **Custom `Tabs.tsx`**: Requires passing all tabs as a single `items` array prop, limiting flexible layout composition (e.g., placing badges, wrappers, or custom headers between triggers).
- **`shadcn/ui` (`@radix-ui/react-tabs`)**: Uses composable primitives (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`) with `data-state="active" | "inactive"` and `forceMount` support for animations or preserving form state across tab switches.

---

## 3. Disclosure (`playground/Disclosure.tsx`)
- **Custom `Disclosure.tsx`**: Leverages native `<button type="button">` for built-in `Enter`/`Space` activation, `aria-expanded`, `aria-controls`, and `useId()` for the controlled panel.
- **Production Gaps**: Lacks height/opacity exit animation orchestration (`Presence`), `data-state="open" | "closed"` styling hooks, and disabled state styling/focus conventions provided by `@radix-ui/react-collapsible`.
