<script lang="ts">
  import Icon from './Icon.svelte';
  import { followLink } from './navigation.js';
  export let title: string;
  export let href: string;
  export let variant: 'default' | 'person' | 'place' | 'election' = 'default';
  export let eyebrow = '';
  export let description = '';
  export let count = '';
  export let actionLabel = 'View record';
  export let status = '';
  export let hasUtilities: boolean | undefined = undefined;
  export let photo: string | undefined = undefined;
  export let accent = 'var(--color-blue)';
  export let navigate: ((href: string) => void) | undefined = undefined;
</script>
<article class="entity-card index-tile" class:place-tile={variant === 'place'} class:person-tile={variant === 'person'} class:election-card={variant === 'election'} class:has-photo={!!photo} style:--card-accent={accent} style:--place-photo={photo ? `url("${photo}")` : undefined}>
  <a class="card-record-link" {href} onclick={(event) => followLink(event, href, navigate)}>
    {#if variant === 'place'}
      {#if photo}<span class="place-card-photo" aria-hidden="true"></span>{:else}<span class="place-card-photo place-card-placeholder" aria-hidden="true"><Icon name="location_on" /></span>{/if}
    {/if}
    <div class={variant === 'place' ? 'place-card-content' : 'index-card-content'}>
      <slot name="media" />
      {#if eyebrow}<small>{eyebrow}</small>{/if}
      <h2>{title}</h2>
      <slot name="affiliation" />
      {#if description}<p>{description}</p>{/if}
      {#if status}<p class="candidate-status"><span class="status-badge">Status</span> {status}</p>{/if}
      <div class="card-footer"><span>{count}</span><b>{actionLabel} <Icon name="arrow_forward" /></b></div>
    </div>
  </a>
  {#if hasUtilities ?? $$slots.utilities}<div class="place-card-utilities index-card-utilities"><slot name="utilities" /></div>{/if}
</article>
