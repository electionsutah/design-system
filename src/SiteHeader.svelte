<script lang="ts">
  import Icon from './Icon.svelte';
  import { followLink } from './navigation.js';
  import type { NavigationItem } from './ui-types.js';
  export let brand: string;
  export let homeHref = '/';
  export let logo: string | undefined = undefined;
  export let logoWidth = 374;
  export let logoHeight = 238;
  export let items: NavigationItem[] = [];
  export let navId = 'main-nav';
  export let menuOpen = false;
  export let menuButton: HTMLButtonElement | undefined = undefined;
  export let inert = false;
  export let navigate: ((href: string) => void) | undefined = undefined;
  function open(event: MouseEvent, href: string) {
    followLink(event, href, navigate);
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) menuOpen = false;
  }
  function keydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && menuOpen && !inert) { menuOpen = false; menuButton?.focus(); }
  }
</script>
<svelte:window onkeydown={keydown} />
<header class="site-header" {inert}>
  <a class="brand" href={homeHref} onclick={(event) => open(event, homeHref)}>
    {#if logo}<img class="brand-logo" src={logo} alt={brand} width={logoWidth} height={logoHeight} />{:else}{brand}{/if}
  </a>
  <button type="button" class="menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls={navId} bind:this={menuButton} onclick={() => menuOpen = !menuOpen}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
  <nav id={navId} class:open={menuOpen} aria-label="Main navigation">
    {#each items as item}<a class:active={item.current} aria-current={item.current ? 'page' : undefined} href={item.href} onclick={(event) => open(event, item.href)}>{item.label}</a>{/each}
  </nav>
  {#if $$slots.actions}<div class="header-actions"><slot name="actions" /></div>{/if}
</header>

<style>
  /* Keep header links legible when a consumer supplies a global link color. */
  .site-header a { color: var(--color-paper); }
</style>
