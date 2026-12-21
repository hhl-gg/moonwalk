# AGENTS.md

Instructions for coding agents working in this repository.

## Project

Moonwalk is a framework-agnostic design system written in SCSS. It must work equally well in plain HTML (one compiled stylesheet) and in frameworks such as Svelte/SvelteKit (Svelte components, compiled CSS and importable SCSS tools).

**Status:** see the component roadmap. Keep this file in step with the implementation.

## Visual direction

Minimal and content-first, inspired by Notion's product design but not a copy: do not use its logo, illustrations, font or exact palette.

- White page, warm grays, near-black primary action. Use `accent` (blue) only for focus, selection and link hover.
- Group with hairline borders or `surface-muted`. Keep shadows for floating content.
- Use color to carry meaning, through the status tones: info, success, warning, danger. Never rely on color alone.
- Text has three levels: `text`, `text-secondary`, `text-muted`.
- `border` is a decorative hairline. Form controls use `border-strong`, which meets 3:1 contrast.

## Core principle

CSS custom properties hold the values; SCSS is the authoring tool.

- Anything a consumer may theme or override at runtime is a custom property.
- Use SCSS for maps, loops, mixins, functions and splitting code into modules.
- Breakpoints are the exception: they live in an SCSS map, because custom properties do not work in media queries.

## Structure

```
src/
├── tokens/      # raw values: color, space, type, radius, shadow, motion, z-index, breakpoints
├── themes/      # semantic properties mapped to tokens, light and dark
├── tools/       # mixins and functions; must emit no CSS when loaded
├── base/        # reset, typography, element defaults
├── layout/      # container, stack, cluster, grid, shell
├── components/  # one partial per component
├── utilities/   # small set of helpers, e.g. visually-hidden
└── index.scss   # entry point; declares the layer order
dist/            # compiled CSS and packaged Svelte components; generated, never edit by hand
svelte/          # Svelte 5 components that render the ds- classes; index.ts exports them
.storybook/      # Storybook configuration and its own styles
stories/         # one .stories.svelte file per component, plus foundations and layout
```

Each folder has an `_index.scss` that forwards its partials.

## Rules

### Sass
- Use `@use` and `@forward`. Never use `@import`.
- Use namespaced built-in modules (`map.get`, `math.div`), not the deprecated global functions.
- Keep nesting shallow: states, modifiers and media queries only.

### Naming
- Prefix every class and custom property with `ds-`.
- Classes follow BEM: `.ds-button`, `.ds-button__icon`, `.ds-button--primary`.
- Custom properties follow `--ds-<category>-<name>`: `--ds-space-4`, `--ds-color-surface`.

### Cascade
- All emitted CSS goes in a cascade layer, in this order:
  `@layer ds.tokens, ds.themes, ds.base, ds.layout, ds.components, ds.utilities;`
- Style with single-class selectors. No IDs, and no `!important` outside utilities.
- Element selectors belong only in `base/`.

### Tokens and themes
- Components use semantic color properties (`--ds-color-text`), never raw palette tokens or literal colors.
- Use tokens for spacing, type, radius, shadow and motion. Add a token only when no existing one fits.
- Raw colors are `--ds-palette-*` and only `themes/` may use them.
- Every semantic color needs a light and a dark value. Add it as a pair in `src/themes/_color.scss`, which emits `light-dark()`.
- `data-theme="light|dark"` forces a theme on `<html>` or any element. Keep the semantic colors declared on both `:root` and `[data-theme]`; Vite's CSS minifier breaks nested themes otherwise.

### Portability
- No framework-specific code or selectors in `src/`.
- Components must work from HTML and classes alone. Framework wrappers, if added, stay thin and live outside `src/`.

### Accessibility
- Style native elements and states: `:disabled`, `:focus-visible`, `[aria-expanded]`, `[aria-invalid]`, `<dialog>`.
- Never remove a focus outline without a visible replacement.
- Meet WCAG 2.2 AA contrast in both themes.
- Respect `prefers-reduced-motion`.

### Svelte components
- Svelte 5 with runes and `<script lang="ts">`. No `<style>` blocks: all styling lives in `src/`, so plain HTML gets the same result.
- Take MUI's API as a reference for props and events, but use our names: `variant`, `size` (`sm`, `md`, `lg`), `tone`, `hint`, `error`, `startIcon`, `endIcon`.
- Use snippets for content. Text props that may need markup accept `string | Snippet` and render through `internal/Content.svelte`.
- Use native event attributes (`onclick`, `onchange`). Custom callbacks are lowercase too, such as `onclose`.
- State the parent may control is `$bindable()` without a fallback value, so binding to `undefined` works. Bind the main element to `ref`.
- Spread remaining attributes onto the main element and merge `class` with an array.
- Generate ids with `$props.id()`, and touch the DOM only in effects, attachments or handlers, so server rendering works.
- Describe props with JSDoc; Storybook turns them into docs and controls.

### Stories
- Write stories in `.stories.svelte` files with `preview.meta()` from `.storybook/preview.js`. Do not install `@storybook/addon-svelte-csf`; Storybook 11 includes it.
- A story with controls uses a `template` snippet. A story with fixed content needs `asChild`, or Storybook wraps it in the documented component.
- Cover behavior with `play` functions: events, keyboard, focus and ARIA state.
- Token pages read custom properties from the loaded stylesheet through `stories/docs/tokens.js`. Never list token values by hand.
- The HTML panel shows the rendered markup for people who do not use Svelte. It comes from `.storybook/manager.js` and `format-html.js`.
- Classes used only by Storybook start with `docs-` and live in `.storybook/preview.css`.
- Set the sidebar order with `storySorts` in `.storybook/main.js`.

## Package interface

Ship both compiled CSS and SCSS source through `exports` in `package.json`:

- `moonwalk/css`: the compiled stylesheet
- `moonwalk/css/min`: the minified stylesheet
- `moonwalk/tools`: SCSS mixins and functions
- `moonwalk/svelte`: Svelte components with types; `svelte` is an optional peer dependency

Class names, custom properties, mixins, export paths and component props are public API. Do not rename or remove them without flagging it as a breaking change.

## Tooling

- Use npm.
- TypeScript stays on 6.x: `@sveltejs/package` and Storybook's prop docs do not support 7 yet.
- Compiler: `sass` 1.x. Do not upgrade to 2.x until Vite supports it; Vite 8 requires 1.x.
- Component explorer: Storybook with `@storybook/svelte-vite`, `addon-docs` and `addon-a11y`. Telemetry is off.
- Also installed: `postcss` with `autoprefixer`, and `stylelint` with `stylelint-config-standard-scss`.
- Do not add Style Dictionary, Changesets or visual regression tooling unless asked.

Commands:

- `npm run dev`: compile in watch mode, without vendor prefixes
- `npm run build`: write full and minified CSS to `dist/`; also runs on `npm install`
- `npm run storybook`: develop on http://localhost:6006
- `npm run build:storybook`: write a static Storybook to `storybook-static/`
- `npm run check`: type-check the Svelte components and stories
- `npm run lint`: run stylelint

## Component roadmap

Build in phase order, and only when asked. Move a component to "Done" when its styles and stories are finished.

**Done:** badge, button, callout, card, eyebrow, field, icon button, input, spinner. Typography, links, dividers, code and keyboard keys are base styles. Layout has container, stack, cluster, grid and shell.

**Phase 1: forms**

| Component | Built on |
|---|---|
| Textarea | `<textarea>`, with `field-sizing: content` as an enhancement |
| Select | `<select>` |
| Checkbox | `<input type="checkbox">` |
| Radio group | `<fieldset>` and `<input type="radio">` |
| Switch | `<input type="checkbox" role="switch">` |
| Button group | `.ds-button` |

**Phase 2: content and feedback**

| Component | Built on |
|---|---|
| List | `<ul>`, including a row with thumbnail, title, description and metadata |
| Table | `<table>` |
| Avatar | `<img>`, or initials |
| Accordion | `<details>` |
| Progress | `<progress>` |
| Skeleton | CSS only |

**Phase 3: navigation and overlays**

| Component | Built on |
|---|---|
| Breadcrumbs | `<nav>` and `<ol>` |
| Pagination | `<nav>` and links |
| App bar | `<header>` |
| Tabs | Links; in-page panels need JS |
| Dialog | `<dialog>`, including its backdrop |
| Drawer | `<dialog>` styled as a side panel |
| Menu and popover | `popover` attribute; full keyboard support needs JS |
| Tooltip | CSS for simple cases; dismissing with Esc needs JS |

**Later, when a project needs it:** slider, number field, toggle button, removable chip, toast, stepper, timeline, notification dot, table of contents, icon guidelines.

**Out of scope:** autocomplete, transfer list, data grid, date pickers, charts, tree view and menubar need substantial JS; use a dedicated library styled with our tokens. Also skip floating action button, speed dial, bottom navigation, rating, image list and masonry.

`src/` ships CSS only. Where a component needs JS, its Svelte version provides it. Plain HTML users copy the markup from the HTML panel and add the behavior themselves.

## Adding a component

1. Create `src/components/_<name>.scss` and forward it from `src/components/_index.scss`.
2. Cover the relevant states: hover, focus-visible, active, disabled, invalid.
3. Create `svelte/<Name>.svelte` and export it from `svelte/index.ts`.
4. Add `stories/components/<Name>.stories.svelte` with a Playground story, every variant and state, and `play` functions for behavior.
5. Run lint, check and build, then check the stories in light and dark, including the Interactions and Accessibility tabs.
6. Update the component roadmap.
