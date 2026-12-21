<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Content from './internal/Content.svelte';

  interface Tab {
    value: string;
    label: string | Snippet;
    disabled?: boolean;
    /** Give every tab an href when each one is a page of its own. */
    href?: string;
  }

  interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onchange'> {
    tabs: Tab[];
    /** Selected tab. Defaults to the first one that is not disabled. */
    value?: string;
    /** Accessible name of the tabs. */
    label: string;
    /** Called with the new value. */
    onchange?: (value: string) => void;
    /** Content of the selected tab. Not used when the tabs are links. */
    panel?: Snippet<[string]>;
  }

  const uid = $props.id();
  let {
    tabs,
    value = $bindable(),
    label,
    onchange,
    panel,
    class: className,
    ...rest
  }: Props = $props();

  const links = $derived(tabs.some((tab) => tab.href !== undefined));
  const selected = $derived(value ?? tabs.find((tab) => !tab.disabled)?.value);
  const buttons: Record<string, HTMLButtonElement> = {};

  function select(next: string) {
    if (next === selected) return;
    value = next;
    onchange?.(next);
  }

  function onkeydown(event: KeyboardEvent & { currentTarget: HTMLElement }) {
    const enabled = tabs.filter((tab) => !tab.disabled);
    const index = enabled.findIndex((tab) => tab.value === selected);
    const forward =
      getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const targets: Record<string, number> = {
      ArrowLeft: index - 1,
      ArrowRight: index - 1,
      [forward]: index + 1,
      Home: 0,
      End: enabled.length - 1,
    };
    if (!(event.key in targets) || !enabled.length) return;

    event.preventDefault();
    const next = enabled[(targets[event.key] + enabled.length) % enabled.length];
    select(next.value);
    buttons[next.value]?.focus();
  }
</script>

<div {...rest} class={['ds-tabs', className]}>
  {#if links}
    <nav aria-label={label}>
      <ul class="ds-tabs__list">
        {#each tabs as tab (tab.value)}
          <li>
            <a
              class="ds-tabs__tab"
              href={tab.disabled ? undefined : tab.href}
              aria-current={tab.value === selected ? 'page' : undefined}
              onclick={() => !tab.disabled && select(tab.value)}
            >
              <Content value={tab.label} />
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  {:else}
    <div class="ds-tabs__list" role="tablist" aria-label={label} tabindex="-1" {onkeydown}>
      {#each tabs as tab, index (tab.value)}
        <button
          bind:this={buttons[tab.value]}
          class="ds-tabs__tab"
          type="button"
          role="tab"
          id={`${uid}-tab-${index}`}
          aria-selected={tab.value === selected}
          aria-controls={panel && tab.value === selected ? `${uid}-panel` : undefined}
          tabindex={tab.value === selected ? 0 : -1}
          disabled={tab.disabled}
          onclick={() => select(tab.value)}
        >
          <Content value={tab.label} />
        </button>
      {/each}
    </div>
    {#if panel && selected !== undefined}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div
        class="ds-tabs__panel"
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${tabs.findIndex((tab) => tab.value === selected)}`}
        tabindex="0"
      >
        {@render panel(selected)}
      </div>
    {/if}
  {/if}
</div>
