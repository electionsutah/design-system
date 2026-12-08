<script lang="ts">
  export let color = 'var(--color-nonpartisan)';
</script>
<div class="candidate-result">
  <span class="party-dot" style:background={color} aria-hidden="true"></span>
  <div><strong><slot name="name" /></strong><small><slot name="affiliation" /></small></div>
  <b><slot name="share" /><small><slot name="votes" /></small></b>
</div>
