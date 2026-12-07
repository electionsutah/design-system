<script lang="ts">
  import { designColors } from './tokens.js';
  export let name: string;
  export let votes: number;
  export let total: number;
  export let party: 'democratic' | 'republican' | 'nonpartisan' = 'nonpartisan';
  $: safeVotes = Number.isFinite(votes) ? Math.max(0, votes) : 0;
  $: percent = Number.isFinite(total) && total > 0 ? Math.min(100, safeVotes / total * 100) : 0;
  $: formattedVotes = new Intl.NumberFormat('en-US').format(safeVotes);
</script>
<div class="elut-result">
  <div class="elut-result-heading"><strong>{name}</strong><span>{percent.toFixed(1)}%</span></div>
  <div class="elut-result-track" aria-hidden="true"><div class="elut-result-fill" style:width={`${percent}%`} style:--result-color={designColors[party]}></div></div>
  <small>{formattedVotes} votes</small>
</div>
