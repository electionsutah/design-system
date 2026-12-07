<script lang="ts">
  export let title: string;
  export let eyebrow = '';
  export let href: string | undefined = undefined;
</script>
<article class="elut-card">
  {#if eyebrow}<span class="eyebrow">{eyebrow}</span>{/if}
  <h2>{#if href}<a {href}>{title}</a>{:else}{title}{/if}</h2>
  <slot />
</article>
