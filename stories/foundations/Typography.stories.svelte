<script module>
  import preview from '../../.storybook/preview.js';
  import { reference } from '../docs/meta.js';
  import TokenRows from '../docs/TokenRows.svelte';

  const { Story } = preview.meta({ title: 'Foundations/Typography', parameters: reference });
  const sample = 'The quick brown fox';
</script>

<Story name="Headings">
  <div class="ds-stack">
    <h1>Heading 1</h1>
    <h2>Heading 2</h2>
    <h3>Heading 3</h3>
    <h4>Heading 4</h4>
    <h5>Heading 5</h5>
    <h6>Heading 6</h6>
  </div>
</Story>

<Story name="Text">
  <div class="ds-stack">
    <p>Body text with <a href="#link">a link</a>.</p>
    <p style="color: var(--ds-color-text-secondary)">Secondary text</p>
    <p style="color: var(--ds-color-text-muted)">Muted text</p>
  </div>
</Story>

<Story name="Code and keys">
  <div class="ds-stack">
    <p>Run <code>npm run build</code>, or press <kbd>Ctrl</kbd> + <kbd>N</kbd>.</p>
    <pre><code>@use 'moonwalk/tools' as ds;</code></pre>
  </div>
</Story>

<Story name="Divider">
  <div class="ds-stack">
    <p>Above</p>
    <hr />
    <p>Below</p>
  </div>
</Story>

<Story name="Families">
  <TokenRows prefixes={['font']}>
    {#snippet preview(name)}<span style:font-family="var({name})">{sample}</span>{/snippet}
  </TokenRows>
</Story>

<Story name="Sizes">
  <TokenRows prefixes={['text']}>
    {#snippet preview(name)}<span style:font-size="var({name})">{sample}</span>{/snippet}
  </TokenRows>
</Story>

<Story name="Weights">
  <TokenRows prefixes={['weight']}>
    {#snippet preview(name)}<span style:font-weight="var({name})">{sample}</span>{/snippet}
  </TokenRows>
</Story>

<Story name="Letter spacing">
  <TokenRows prefixes={['tracking']}>
    {#snippet preview(name)}<span style:letter-spacing="var({name})">{sample}</span>{/snippet}
  </TokenRows>
</Story>
