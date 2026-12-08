<script lang="ts">
  import ResultRow from '../src/ResultRow.svelte';
  import snapshot from './fixtures/result-examples.json';
  export let scenario: 'archived' | 'zero-votes' | 'zero-total' | 'long-name' = 'archived';
  export let optionIndex = 0;
  const contest = snapshot.contests[0];
  $: option = contest.options[Math.max(0, Math.min(contest.options.length - 1, Number.isFinite(optionIndex) ? Math.trunc(optionIndex) : 0))];
</script>
<div class="docs-search-example">
  {#if scenario === 'archived'}
    <p>{contest.year} general · {contest.name} · archived snapshot</p>
    <ResultRow name={option.name} votes={option.votes} total={contest.total} party={option.party === 'Republican' ? 'republican' : option.party === 'Democratic' ? 'democratic' : 'nonpartisan'} />
    <p class="docs-example-context">Affiliation as published: {option.party || 'Not reported'}. <a href={contest.source}>Original contest source</a>. Snapshot captured {snapshot.capturedOn}. No winner or certification status is inferred.</p>
  {:else}
    <p>Illustrative edge case — not election returns.</p>
    <ResultRow name={scenario === 'long-name' ? 'Illustrative candidate with a long name and historical ballot designation' : 'Illustrative candidate'} votes={scenario === 'zero-votes' || scenario === 'zero-total' ? 0 : 6200} total={scenario === 'zero-total' ? 0 : 10000} party="nonpartisan" />
    <p class="docs-example-context">These synthetic values demonstrate component behavior. The consuming application must distinguish zero totals from missing data before rendering.</p>
  {/if}
</div>
