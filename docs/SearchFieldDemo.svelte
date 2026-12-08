<script lang="ts">
  import SearchField from '../src/SearchField.svelte';
  import snapshot from './fixtures/directory-examples.json';
  export let value = '';
  export let label = 'Search people';
  export let placeholder = 'Name, office, affiliation, or election year';
  export let shortcut = '';
  $: matches = snapshot.people.filter(row => value.toLowerCase().trim().split(/\s+/).every(word => `${row.name} ${row.office} ${row.party} ${row.year}`.toLowerCase().includes(word)));
</script>
<div class="docs-search-example">
  <p>Search a small main-site sample, such as <strong>Curtis</strong>, <strong>Senate</strong>, or <strong>2024</strong>. The clear button resets these results.</p>
  <SearchField {value} {label} {placeholder} {shortcut} onQuery={next => value = next} />
  <p role="status">{matches.length} of {snapshot.people.length} sample people</p>
  <ul class="docs-search-results">{#each matches as row (row.href)}<li><a href={row.href}><strong>{row.name}</strong><span>{row.office} · {row.year}</span></a></li>{:else}<li>No matching people in this sample. Clear the search or try another term.</li>{/each}</ul>
  <p class="docs-example-context">Snapshot captured {snapshot.capturedOn} · <a href={snapshot.source}>Source export</a>. {#if shortcut}The shortcut label is a visual hint; the consuming application implements the shortcut.{/if}</p>
</div>
