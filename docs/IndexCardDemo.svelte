<script lang="ts">
  import { IndexCard, Avatar, Button, EvidencePopover } from '../src/index.js';
  import portrait from './fixtures/avatar-photo.json';
  import snapshot from './fixtures/directory-examples.json';
  export let kind: 'person' | 'place' | 'party' | 'election' = 'person';
  export let recordIndex = 0;
  export let withPhoto = false;
  export let withSources = false;
  export let longTitle = false;
  $: records = (kind === 'person' ? snapshot.people : kind === 'place' ? snapshot.places : kind === 'party' ? snapshot.parties : snapshot.elections);
  $: selectedIndex = Math.max(0, Math.min(records.length - 1, Number.isFinite(recordIndex) ? Math.trunc(recordIndex) : 0));
  $: record = records[selectedIndex];
  $: sourceId = `index-card-source-${kind}-${selectedIndex}`;
</script>
<div class="docs-single-card">
  <IndexCard title={longTitle && kind === 'person' ? `${record.name} · ${snapshot.people[selectedIndex].office}` : record.name} href={record.href} variant={kind === 'party' ? 'default' : kind} eyebrow={kind === 'party' ? 'Published affiliation' : ''} description={kind === 'person' ? snapshot.people[selectedIndex].office : 'Selected record from the main-site filing snapshot'} count={`${record.filings.toLocaleString('en-US')} filings`} hasUtilities={withSources}>
    <svelte:fragment slot="media">{#if kind === 'person'}<Avatar className="card-avatar" src={withPhoto && record.href.endsWith('/john-curtis/') ? portrait.src : undefined} />{:else if kind === 'party'}<Avatar className="card-avatar" icon="flag" />{/if}</svelte:fragment>
    <svelte:fragment slot="affiliation">{#if kind === 'person'}<small class="card-party">{snapshot.people[selectedIndex].party}</small>{/if}</svelte:fragment>
    <svelte:fragment slot="utilities">{#if withSources}<Button variant="text" popovertarget={sourceId}>Sources and notes</Button><EvidencePopover id={sourceId} title={`Sources · ${record.name}`}><p>Counts are from the documentation snapshot captured {snapshot.capturedOn}.</p><p><a href={snapshot.source}>Full filing export</a> · <a href={record.source}>Selected original source</a></p></EvidencePopover>{/if}</svelte:fragment>
  </IndexCard>
  <p class="docs-example-context">Main-site record snapshot. {#if withPhoto && record.href.endsWith('/john-curtis/')}Portrait: <a href={portrait.sourceUrl}>{portrait.title}</a> · {portrait.artist} · {portrait.license}.{:else}Fallback media is intentional; this example does not supply a portrait or place photo.{/if}</p>
</div>
