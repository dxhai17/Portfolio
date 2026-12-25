# Frontend conventions

These apply to everything in `src/` and `public/`. The folder layout is in
[AGENTS.md](../../AGENTS.md), and the shared rules are in [common.md](common.md).

## Components

- One component per file, in PascalCase, as the default export.
- Hooks are named `useSomething.ts`. Put a hook in `src/hooks/` once several components use it.
- Declare props with a `type` next to the component.
- `verbatimModuleSyntax` is on, so import types with `import type`.
- Split a component when it does more than one job.

## Content

Text, links and lists live in `src/data/` as typed values. Components read them and never
hardcode them, so content can change without touching the scene.

## State

- Keep state in the component that uses it, and lift it only when a sibling needs it.
- Use React state for things that change occasionally, such as hovered or selected.
- Use refs for values that change every frame, such as position and rotation.
- Do not add a state library until passing props becomes a real problem.

## 3D scene

- Files in `src/scene/` return Three.js elements. HTML there needs drei's `<Html>`;
  other HTML belongs in `src/ui/`.
- `Experience.tsx` only composes the scene. Each object's logic stays in its own file.
- Wrap components that load models or textures in `<Suspense>`.
- Name models in lowercase kebab-case: `public/models/<name>.glb`.

## Animation

- Use GSAP for one-off motion, such as a jump on click, and `useFrame` for continuous motion.
- In `useFrame`, mutate refs and multiply motion by `delta`, so speed does not depend on the
  frame rate. Never call `setState` every frame.
- Clean up GSAP animations when a component unmounts.

## Interaction

- Clickable objects need a hover state and `useCursor`.
- Call `event.stopPropagation()` when a click should not reach the objects behind.
- Hover does not exist on touch screens, so nothing important may depend on it alone.

## Performance

- Create geometries, materials and vectors outside `useFrame`, not on every frame.
- Reuse geometries and materials, and use drei's `<Instances>` for many copies of one object.
- Keep `.glb` files and textures small. Compress them before adding them.
- Cap the pixel ratio with `dpr={[1, 2]}` on `<Canvas>` if high-density screens run slowly.
- Few lights should cast shadows, because each one renders the scene again.

## Styling

- Put shared colors, fonts and spacing in CSS variables in `src/index.css`.
- Put a component's own styles in a CSS module beside it, such as `Panel.module.css`.
- Check layouts at phone and desktop widths.

## Accessibility

- Important information must also be available as HTML, because screen readers cannot read a canvas.
- Use real `<button>` and `<a>` elements in `src/ui/`, usable from the keyboard.
- Reduce motion when the visitor has `prefers-reduced-motion` set.
- Show a message instead of a blank page when WebGL is unavailable.
