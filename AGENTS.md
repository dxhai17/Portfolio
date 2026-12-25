# Portfolio: context for AI agents

This is the single source of truth for every AI agent working in this repository.
`CLAUDE.md` and `GEMINI.md` only import this file, so edit project rules here or in
`docs/convention/`, never in those two.

## What we are building

An interactive 3D portfolio website that introduces its owner and their tech stack.
Visitors explore a 3D scene; it is not a conventional flat web page.

- **Avatar:** a 3D model of the owner, made from a `.png` photo of them.
- **Technology objects:** interactive 3D objects, each representing a technology the owner knows.
- **Models** come from Blender and are loaded as `.glb` files.
- **Priority:** a beautiful frontend matters more than a backend or database. There is neither today.

The owner is learning Three.js through tutorials, so prefer readable code and explain
the 3D concepts behind a change.

## Rules

- Never commit or push unless the owner explicitly asks, and never push directly to `main`.
- Do not invent the owner's biography, projects or technologies. Ask for them.
- Keep to the structure below. If a change needs a new top-level folder, update this file with it.

## Current state

- `src/scene/demo/` holds three practice shapes (hover, click, drag). They are placeholders
  until the real models exist.
- The avatar has not been made yet and the photo has not been added.
- `src/data/technologies.ts` is an empty list, and nothing renders it yet.

Update this section when any of these change.

## Stack

| Concern | Tool |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite 8 |
| 3D | Three.js through `@react-three/fiber` 9 |
| 3D helpers | `@react-three/drei` 10 |
| Animation | GSAP for one-off tweens, `useFrame` for continuous motion |
| Lint | oxlint |

## Commands

```bash
npm install
npm run dev      # dev server
npm run build    # type-check, then production build
npm run lint
npm run preview  # serve the production build
```

There is no test suite. Run `npm run lint` and `npm run build` after changing code, and
check visual changes in the browser.

## Structure

```text
blender/              Blender source files (.blend); not shipped to visitors
  reference/          Reference images for modelling, such as the owner's photo
docs/convention/      Rules for writing code and using Git
public/
  models/             Exported .glb files, served at /models/<name>.glb
  textures/           Textures loaded at runtime, served at /textures/<name>
src/
  main.tsx            React entry point
  App.tsx             Creates the <Canvas>; HTML overlays go beside it
  index.css           Global styles
  scene/              Everything rendered inside <Canvas>
    Experience.tsx    Composes the whole scene
    Lights.tsx
    Floor.tsx
    avatar/           The owner's 3D model
    tech/             Technology objects
    demo/             Practice shapes, to be removed later
  ui/                 HTML rendered outside <Canvas>: panels, loader, navigation
  data/               Typed content, kept separate from components
    technologies.ts   The list of technologies and their models
  hooks/              Hooks shared by several components
```

Empty folders contain a `.gitkeep`. Delete it once the folder has a real file.

## Conventions

Read the matching file before you change code, and follow it:

- [docs/convention/common.md](docs/convention/common.md): Git, secrets, code style. Applies to every change.
- [docs/convention/frontend.md](docs/convention/frontend.md): React, the 3D scene, animation, performance, styling.
- [docs/convention/backend.md](docs/convention/backend.md): rules for a future backend. None exists yet.

## Adding a model from Blender

1. Save the source as `blender/<name>.blend`.
2. Apply transforms, then export glTF Binary to `public/models/<name>.glb`. Use lowercase kebab-case.
3. Create the component in `src/scene/avatar/` or `src/scene/tech/` and load the file with
   `useGLTF('/models/<name>.glb')` from drei.
4. For a technology, add an entry to `src/data/technologies.ts`.
5. Add the component to `Experience.tsx` inside `<Suspense>`, because loading a model suspends.

Keep `.glb` files small, since every visitor downloads them. drei fetches the decoder for
Draco-compressed models from a Google CDN by default.

## Troubleshooting

If the page is blank, check that WebGL is enabled in the browser before debugging the code.
Brave had it disabled on the owner's machine.
