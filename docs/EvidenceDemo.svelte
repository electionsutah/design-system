<script lang="ts">
  import Button from '../src/Button.svelte';
  import EvidencePopover from '../src/EvidencePopover.svelte';
  import snapshot from './fixtures/directory-examples.json';
  export let id = 'sample-evidence';
  export let title = 'Sources and notes';
  export let personIndex = 0;
  $: person = snapshot.people[Math.max(0, Math.min(snapshot.people.length - 1, Number.isFinite(personIndex) ? Math.trunc(personIndex) : 0))];
</script>
<div class="docs-search-example">
  <p><a href={person.href}>{person.name}</a> · {person.office} · {person.year}</p>
  <Button variant="secondary" popovertarget={id}>Sources and notes</Button>
  <EvidencePopover {id} {title}>
    <p>The selected filing in the documentation snapshot lists <strong>{person.name}</strong>, {person.office}, in {person.year}, with affiliation “{person.party}”.</p>
    <p><a href={person.source}>Original filing source</a></p>
    <p>Snapshot captured {snapshot.capturedOn}. <a href={snapshot.source}>Website filing export</a> · <a href={person.href}>Person record and full filing history</a>.</p>
    <p>This note describes the selected source record, not current officeholding or present-day affiliation.</p>
  </EvidencePopover>
</div>
