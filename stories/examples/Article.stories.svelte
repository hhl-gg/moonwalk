<script module>
  import preview from '../../.storybook/preview.js';
  import Article from './Article.svelte';

  const { Story } = preview.meta({
    title: 'Examples/Article',
    component: Article,
    parameters: { layout: 'fullscreen', controls: { disable: true } },
  });
</script>

<Story name="Article" />
