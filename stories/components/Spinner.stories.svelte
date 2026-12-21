<script module>
  import preview from '../../.storybook/preview.js';
  import { Cluster, Spinner } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Spinner',
    component: Spinner,
    parameters: describe('Shows that something is loading when the duration is unknown.'),
  });
</script>

<Story name="Playground" args={{ label: 'Loading', size: 'md' }} />

<Story name="Sizes" asChild>
  <Cluster>
    <Spinner size="sm" />
    <Spinner />
    <Spinner size="lg" />
  </Cluster>
</Story>
