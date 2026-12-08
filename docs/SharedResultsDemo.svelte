<script lang="ts">
  import { ResultCardFrame, ResultCandidate, EvidencePopover, Button } from '../src/index.js';
  import snapshot from './fixtures/result-examples.json';
  export let contestIndex = 0;
  export let detailed = true;
  export let exampleId = 'archived-senate-result';
  $: contest = snapshot.contests[Math.max(0, Math.min(snapshot.contests.length - 1, Number.isFinite(contestIndex) ? Math.trunc(contestIndex) : 0))];
  const format = (value: number) => new Intl.NumberFormat('en-US').format(value);
  const color = (party: string) => party === 'Republican' ? 'var(--color-republican)' : party === 'Democratic' ? 'var(--color-democratic)' : 'var(--color-unaffiliated)';
</script>
<div class="docs-results-example">
  <p class="docs-example-context">Archived main-site result snapshot, captured {snapshot.capturedOn}. Names, labels, totals, and sources are preserved. This example does not infer a winner or certification status.</p>
  <ResultCardFrame {detailed}>
    <svelte:fragment slot="heading"><p>{contest.year} general · {contest.category}</p><h3>{contest.name}</h3></svelte:fragment>
    <svelte:fragment slot="results">
      <p class="result-area">Utah · statewide archived contest</p>
      {#each contest.options as option (option.id)}<ResultCandidate color={color(option.party)}>
        <span slot="name">{option.name}</span><span slot="affiliation">{option.party || 'Affiliation not reported'}</span>
        <span slot="share">{contest.total > 0 ? `${(option.votes / contest.total * 100).toFixed(2)}%` : '—'}</span>
        <span slot="votes">{format(option.votes)} votes</span>
      </ResultCandidate>{/each}
      <p class="votes-total">{format(contest.total)} total votes · {contest.totalBasis}</p>
    </svelte:fragment>
    <p slot="certification">Archive example. Refer to the original source for reporting and certification information.</p>
    <svelte:fragment slot="footer"><a href={contest.source}>Original result source</a><Button variant="text" popovertarget={exampleId}>Sources and notes</Button></svelte:fragment>
  </ResultCardFrame>
  <EvidencePopover id={exampleId} title={`Sources · ${contest.name}`}>
    <p><a href={contest.source}>Original published contest</a> · election date {contest.electionDate}.</p>
    <p>Source timestamp stored in the archive: {contest.asOf || 'Not reported'}. Documentation snapshot captured {snapshot.capturedOn}.</p>
    <p>Shares use the published contest total. The application supplies the calculations, source context, and status; the shared components arrange the supplied content.</p>
    <p><a href="https://www.electionsutah.org/elections/2024/">Browse the 2024 election archive</a></p>
  </EvidencePopover>
</div>
