# Common conventions

These apply to the whole repository. See also [frontend.md](frontend.md) and [backend.md](backend.md).

## Git

The one firm rule: **never push directly to `main`.** Work on a branch and merge it through a
pull request.

The rest is guidance:

- Name branches after the work, such as `feat/avatar-model` or `fix/blank-canvas`.
- Write commit messages that say what changed, such as `Add hover state to tech objects`.
  No fixed format is required.
- Prefer small commits that each cover one change.
- Run `npm run lint` and `npm run build` before opening a pull request.

AI agents must also not commit or push unless the owner explicitly asks.

## Files that stay out of Git

- Secrets: API keys, tokens and passwords. Keep them in `.env.local`, which is ignored.
  A plain `.env` is not ignored, so do not put secrets there.
- Generated output: `node_modules/` and `dist/`.

Git keeps every version of a binary file, so commit `.blend`, `.glb` and texture files when
they reach a useful state, not after every small tweak.

## Code

- Write code, file names and documentation in English.
- Use TypeScript. Avoid `any`; use `unknown` and narrow it when the type is not known.
- Choose names that explain themselves. Comment on why, not on what.
- Remove dead code instead of commenting it out.
- Add a dependency only when it saves real work, and check that the installed ones
  (especially drei) do not already cover the need.
- Fix lint errors instead of disabling the rule. If a rule must be disabled, say why in a comment.

## Documentation

When a change makes `AGENTS.md` or a file in this folder wrong, update it in the same change.
