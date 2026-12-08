<script lang="ts">
  /** Presentation only: applications supply result calculations and status. */
  export let detailed = false;
</script>
<article class="result-card" class:detailed>
  <header><slot name="heading" /></header>
  <div class="card-visual" class:without-visual={!$$slots.visual}>
    <slot name="visual" />
    <div class="card-results"><slot name="results" /></div>
  </div>
  <slot />
  <slot name="certification" />
  {#if $$slots.footer}<footer><slot name="footer" /></footer>{/if}
</article>
