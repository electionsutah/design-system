<script lang="ts">
  import { anchoredPopover } from './anchored-popover.js';
  export let id: string;
  export let title: string;
  export let closeLabel = 'Close evidence';
  export let className = '';
</script>
<div class={`evidence-popover ${className}`.trim()} {id} popover="auto" use:anchoredPopover={id} aria-labelledby={`${id}-title`}>
  <header><strong id={`${id}-title`}>{title}</strong><button type="button" popovertarget={id} popovertargetaction="hide" aria-label={closeLabel}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button></header>
  <slot />
</div>
