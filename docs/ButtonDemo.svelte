<script lang="ts">
  import Button from '../src/Button.svelte';
  export let variant: 'primary' | 'secondary' | 'text' = 'primary';
  export let disabled = false;
  export let large = false;
  export let label = 'Apply filters';
  let count = 0;
</script>
<div class="demo-stack"><div><Button {variant} {disabled} {large} on:click={() => count += 1}>{label}</Button></div><p aria-live="polite">Activated {count} {count === 1 ? 'time' : 'times'}.</p></div>
