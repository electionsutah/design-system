<script lang="ts">
  import Icon from './Icon.svelte';
  export let src: string | undefined = undefined;
  /** Decorative when a visible name accompanies the avatar. */
  export let alt = '';
  export let icon = 'account_circle';
  export let background = 'var(--color-avatar-surface)';
  export let foreground = 'var(--color-avatar-text)';
  export let className = '';
  export let tag: 'span' | 'div' = 'span';
</script>
<svelte:element this={tag} class="elut-avatar {className} {src ? 'photo-avatar' : 'icon-avatar affiliation-avatar'}" style:--avatar-background={background} style:--avatar-foreground={foreground} aria-hidden={alt ? undefined : 'true'} role={!src && alt ? 'img' : undefined} aria-label={!src && alt ? alt : undefined}>
  {#if src}<img {src} {alt} loading="lazy" decoding="async" />{:else}<Icon name={icon} />{/if}
</svelte:element>
