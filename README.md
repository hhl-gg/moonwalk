# Design system

A framework-agnostic design system written in SCSS.

## Develop

```sh
npm install
npm run storybook        # explore and develop components on http://localhost:6006
npm run build            # full and minified CSS in dist/
npm run dev              # rebuild dist/ on change, for use in another project
npm run build:storybook  # static Storybook in storybook-static/, ready to host
npm run lint
```

Storybook has controls for every component, HTML to copy, a light/dark switch in the toolbar, and accessibility results in the Accessibility tab. It reads the SCSS directly, so changes show up on save.

## Use

**Plain HTML**

```html
<link rel="stylesheet" href="design-system.min.css" />
<button class="ds-button ds-button--primary">Save</button>
```

**SvelteKit**: run `npm install <path-to-this-folder>`, then in `+layout.svelte`:

```svelte
<script>
  import 'design-system/css';
  let { children } = $props();
</script>

{@render children()}
```

The SCSS tools need `sass` in the consuming project, and `vitePreprocess()` (from `@sveltejs/vite-plugin-svelte`) set as `preprocess` in the Svelte config:

```svelte
<style lang="scss">
  @use 'design-system/tools' as ds;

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
