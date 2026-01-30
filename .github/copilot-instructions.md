# Copilot / AI Agent Instructions for this repository

Purpose: help AI agents become productive quickly working on this Vite + React (client-only) example app.

Big picture
- Single-page React app scaffolded with Vite. Entry: `src/main.jsx` -> `src/App.jsx`.
- `App.jsx` holds the top-level UI state: `data` (array of people) and `theme` (light/dark).
- Data flow: `App` passes `data` + `setData` to `AddForm`, and `data` + `deleteUser` to `PersonList` -> `User`.
- Theme flows: `App` -> `Header` (toggle) and persisted to `localStorage` under key `mode`.
- Static assets (icons) live in `src/assets` and are imported by components (e.g., `User.jsx`).

Key files and patterns (examples)
- `src/App.jsx`: main state & effects; shows intentional use of hooks and component composition.
- `src/components/AddForm.jsx`: controlled inputs; `setData([...data, person])` appends new items. Note: option `value`s are `"male"`/`"female"`.
- `src/components/PersonList.jsx` + `src/components/User.jsx`: list rendering via `data.map(...)` and callback-based deletion: `deleteUser(item.id)`.
- CSS is colocated with components: each component imports its own `*.css` file in the same folder.

Project-specific conventions
- Files use `.jsx` extensions for React components and default exports for components.
- Component directory: `src/components/` with PascalCase filenames (e.g., `AddForm.jsx`).
- State shape: people are `{ id: number, name: string, gender: string }`; code expects `gender` values `male` or `female` when selecting icons and border colors.
- Side-effects: theme persistence uses `localStorage.setItem('mode', theme)` in `App.jsx`.

Notable quirks / discovered issues agents should be aware of
- `AddForm.jsx` initializes `gender` with `"ชาย"` (Thai text) while option `value`s are `"male"`/`"female"`. Align these strings when modifying form defaults or validation.
- `App.jsx` contains a `useEffect()` with no dependency array (runs every render) and another with `[]` (runs once). Preserve or intentionally change this behavior when editing.

Build / dev / lint workflows
- Local dev: `npm run dev` (uses Vite). Default dev server from `vite` in `package.json`.
- Production build: `npm run build`.
- Linting: `npm run lint` (project includes `eslint.config.js`).

Integration points
- No backend or external APIs — app is client-only. Persistence is local-only via `localStorage`.
- Static images referenced from `src/assets` (e.g., `boy.svg`, `girl.svg`).

How to make common changes (examples)
- Add a new person field: update `data` shape in `App.jsx`, update `AddForm.jsx` controlled inputs + `saveData`, and update `User.jsx` rendering.
- Change theme storage key: update `App.jsx` where `localStorage.setItem('mode', theme)` is used and anywhere `mode` is read.
- Ensure CSS imports remain at top of components to preserve current bundling assumptions.

When editing, prefer minimal, focused changes. Refer to these files first:
- `src/App.jsx`
- `src/components/AddForm.jsx`
- `src/components/PersonList.jsx`
- `src/components/User.jsx`
- `src/components/Header.jsx`

If anything in this doc is unclear or you want me to expand on a section (examples, tests, or a checklist for PRs), tell me which part to iterate on.
