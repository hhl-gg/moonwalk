<script lang="ts" module>
  const paths = {
    info: 'M10 9.5v4M10 6.5v.01M17.25 10a7.25 7.25 0 1 1-14.5 0 7.25 7.25 0 0 1 14.5 0Z',
    success: 'm7 10.25 2 2 4-4.5M17.25 10a7.25 7.25 0 1 1-14.5 0 7.25 7.25 0 0 1 14.5 0Z',
    warning: 'M10 8v3.5M10 14v.01M8.9 3.4 2.6 14.6a1.25 1.25 0 0 0 1.1 1.9h12.6a1.25 1.25 0 0 0 1.1-1.9L11.1 3.4a1.25 1.25 0 0 0-2.2 0Z',
    danger: 'M10 6.5v4M10 13.5v.01M17.25 10a7.25 7.25 0 1 1-14.5 0 7.25 7.25 0 0 1 14.5 0Z',
    close: 'm5.5 5.5 9 9m0-9-9 9',
    'chevron-left': 'm12 5-5 5 5 5',
    'chevron-right': 'm8 5 5 5-5 5',
    'chevron-down': 'm5 8 5 5 5-5',
  };
  export type IconName = keyof typeof paths;
</script>

<script lang="ts">
  let { name, class: className }: { name: IconName; class?: string } = $props();
</script>

<svg
  class={className}
  width="20"
  height="20"
  viewBox="0 0 20 20"
  fill="none"
  stroke="currentColor"
  stroke-width="1.5"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d={paths[name]} />
</svg>
