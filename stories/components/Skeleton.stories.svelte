<script module>
  import preview from '../../.storybook/preview.js';
  import { Cluster, Skeleton, Stack } from '../../svelte-components/index.ts';
  import { describe } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Skeleton',
    component: Skeleton,
    parameters: describe('Stands in for content while it loads, in the same size.'),
  });
</script>

<Story name="Playground" args={{ variant: 'text', width: '12rem' }} />

<Story name="Loading a list item" asChild>
  <Cluster aria-busy="true" aria-label="Loading members" role="region">
    <Skeleton variant="circle" width="2.25rem" />
    <Stack gap="sm" style="flex: 1; --ds-stack-gap: 0">
      <Skeleton width="30%" />
      <Skeleton width="60%" />
    </Stack>
  </Cluster>
</Story>

<Story name="Rectangle" args={{ variant: 'rectangle', height: '8rem' }} />
