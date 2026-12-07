<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  interface Props extends HTMLButtonAttributes { variant?: 'primary' | 'secondary' | 'text'; large?: boolean }
  export let variant: Props['variant'] = 'primary';
  export let large = false;
  export let type: Props['type'] = 'button';
  export let disabled = false;
  let className = '';
  export { className as class };
</script>
<button {...$$restProps} {type} {disabled} class={`btn btn-${variant} ${large ? 'btn-lg' : ''} ${className}`} on:click><slot /></button>
