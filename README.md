# Moonwalk

A framework-agnostic design system written in SCSS, with optional Svelte components.

## Develop

```sh
npm install
npm run storybook        # explore and develop components on http://localhost:6006
npm run build            # CSS and Svelte components in dist/
npm run dev              # rebuild the CSS in dist/ on change, for use in another project
npm run build:storybook  # static Storybook in storybook-static/, ready to host
npm run lint             # SCSS
npm run check            # Svelte and TypeScript
```

Storybook has controls for every component, Svelte code (Code tab) and plain HTML (HTML tab) to copy, a light/dark switch in the toolbar (light by default), and accessibility results in the Accessibility tab. It reads the SCSS directly, so changes show up on save.

## Use

**Plain HTML**

```html
<link rel="stylesheet" href="moonwalk.min.css" />
<button class="ds-button ds-button--primary">Save</button>
```

**Svelte and SvelteKit**: run `npm install <path-to-this-folder>`, then load the stylesheet once in `+layout.svelte`:

```svelte
<script>
  import 'moonwalk/css';
  let { children } = $props();
</script>

{@render children()}
```

Use the components anywhere:

```svelte
<script>
  import { Button, Card, Input } from 'moonwalk/svelte';
  let name = $state('');
</script>

<Card title="Profile">
  <Input label="Name" bind:value={name} hint="As shown on your profile." />

  {#snippet footer()}
    <Button variant="primary" onclick={() => save(name)}>Save</Button>
  {/snippet}
</Card>
```

The components need Svelte 5.29 or later and include types. Attributes and events that are not props, such as `onclick` or `data-*`, go to the main element.

| Group | Components |
|---|---|
| Actions | `Button`, `IconButton`, `ButtonGroup`, `Menu`, `MenuItem` |
| Forms | `Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Radio`, `Switch`, `Field` |
| Content | `Card`, `List`, `ListItem`, `Table`, `Avatar`, `Badge`, `Accordion`, `Eyebrow` |
| Feedback | `Callout`, `Progress`, `Spinner`, `Skeleton`, `Tooltip` |
| Navigation | `AppBar`, `Breadcrumbs`, `Pagination`, `Tabs` |
| Overlays | `Dialog`, `Drawer`, `Popover` |
| Layout | `Container`, `Stack`, `Cluster`, `Grid`, `Shell` |

The SCSS tools need `sass` in the consuming project, and `vitePreprocess()` (from `@sveltejs/vite-plugin-svelte`) as the `preprocess` option. In SvelteKit, pass it to `sveltekit()` in the Vite config, or in `svelte.config.js` in versions that still use that file:

```svelte
<style lang="scss">
  @use 'moonwalk/tools' as ds;

  .hero {
    @include ds.bp(md) {
      padding: var(--ds-space-8);
    }
  }
</style>
```

## Theming

Colors follow the system setting. Set `data-theme="light"` or `data-theme="dark"` on `<html>` or any element to force a theme.

Override any custom property to customize:

```css
:root,
[data-theme] {
  --ds-color-primary: light-dark(#0a6b45, #4fd39a);
  --ds-color-primary-hover: light-dark(#085738, #7be0b4);
  --ds-color-primary-active: light-dark(#06442c, #a5ebcd);
  --ds-radius-md: 0;
}
```

To rebrand, start with `primary` (main buttons) and `accent` and `focus` (selection, link hover, focus ring). They are neutral and blue by default.

Include `[data-theme]` when overriding colors, so that sections with a forced theme get them too.
