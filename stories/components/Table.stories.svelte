<script module>
  import { expect, waitFor, within } from 'storybook/test';
  import preview from '../../.storybook/preview.js';
  import { Table } from '../../svelte-components/index.ts';
  import { describe, noControl } from '../docs/meta.js';

  const { Story } = preview.meta({
    title: 'Components/Table',
    component: Table,
    parameters: describe('For data that people compare across rows and columns.'),
    args: { caption: 'Plans' },
    argTypes: noControl('children'),
  });

  const plans = [
    { name: 'Free', members: '1', price: '€0' },
    { name: 'Plus', members: 'Up to 10', price: '€8' },
    { name: 'Business', members: 'Unlimited', price: '€15' },
  ];
</script>

<Story
  name="Playground"
  args={{ hoverable: true }}
  play={async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('table', { name: 'Plans' })).toBeVisible();
    await expect(canvas.getAllByRole('columnheader')).toHaveLength(3);
  }}
>
  {#snippet template(args)}
    <Table {...args}>
      <thead>
        <tr><th scope="col">Plan</th><th scope="col">Members</th><th scope="col" class="ds-table__number">Price</th></tr>
      </thead>
      <tbody>
        {#each plans as plan (plan.name)}
          <tr>
            <th scope="row">{plan.name}</th>
            <td>{plan.members}</td>
            <td class="ds-table__number">{plan.price}</td>
          </tr>
        {/each}
      </tbody>
    </Table>
  {/snippet}
</Story>

<Story name="Compact, hidden caption" args={{ density: 'compact', hideCaption: true }}>
  {#snippet template(args)}
    <Table {...args}>
      <thead>
        <tr><th scope="col">Plan</th><th scope="col">Members</th><th scope="col" class="ds-table__number">Price</th></tr>
      </thead>
      <tbody>
        {#each plans as plan (plan.name)}
          <tr>
            <th scope="row">{plan.name}</th>
            <td>{plan.members}</td>
            <td class="ds-table__number">{plan.price}</td>
          </tr>
        {/each}
      </tbody>
    </Table>
  {/snippet}
</Story>

<Story
  name="Sticky header"
  args={{ maxHeight: '8rem' }}
  play={async ({ canvasElement }) => {
    const region = within(canvasElement).getByRole('region', { name: 'Plans' });
    region.scrollTop = 60;
    const header = within(region).getAllByRole('columnheader')[0];
    await waitFor(() =>
      expect(Math.abs(header.getBoundingClientRect().top - region.getBoundingClientRect().top)).toBeLessThan(2),
    );
  }}
>
  {#snippet template(args)}
    <Table {...args}>
      <thead>
        <tr><th scope="col">Plan</th><th scope="col">Members</th><th scope="col" class="ds-table__number">Price</th></tr>
      </thead>
      <tbody>
        {#each plans as plan (plan.name)}
          <tr>
            <th scope="row">{plan.name}</th>
            <td>{plan.members}</td>
            <td class="ds-table__number">{plan.price}</td>
          </tr>
        {/each}
      </tbody>
    </Table>
  {/snippet}
</Story>
