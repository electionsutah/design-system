<script lang="ts">
  import { IndexControls, IndexCard, Avatar, SortHeader } from '../src/index.js';
  import type { FilterSelection, Sort } from '../src/index.js';
  import snapshot from './fixtures/directory-examples.json';
  type Dataset = 'people' | 'places' | 'parties' | 'elections';
  type Row = { name: string; href: string; source: string; year: number; filings: number; office?: string; party?: string; people?: number };
  export let dataset: Dataset = 'people';
  export let initialQuery = '';
  export let initialSelection: FilterSelection = {};
  export let initialView: 'grid' | 'list' = 'grid';
  export let exampleName = 'People directory';
  const datasets: Record<Dataset, Row[]> = { people: snapshot.people, places: snapshot.places, parties: snapshot.parties, elections: snapshot.elections };
  const labels = { people: 'people', places: 'places', parties: 'affiliations', elections: 'election years' };
  let query = initialQuery;
  let selection: FilterSelection = initialSelection;
  let view = initialView;
  let sort: Sort | null = null;
  let previous = [dataset, initialQuery, initialSelection, initialView];
  $: if (dataset !== previous[0] || initialQuery !== previous[1] || initialSelection !== previous[2] || initialView !== previous[3]) {
    previous = [dataset, initialQuery, initialSelection, initialView];
    query = initialQuery; selection = initialSelection; view = initialView; sort = null;
  }
  $: definitions = dataset === 'people' ? [{ key: 'year', label: 'Latest filing year' }, { key: 'party', label: 'Affiliation on displayed filing' }, { key: 'office', label: 'Office on displayed filing' }] : [{ key: 'year', label: 'Latest filing year' }];
  function value(row: Row, key: string) { return String(row[key as keyof Row] ?? 'Not reported'); }
  function matches(row: Row, search: string, filters: FilterSelection, omit = '') {
    const haystack = [row.name, row.office, row.party, row.year].filter(Boolean).join(' ').toLowerCase();
    return search.toLowerCase().trim().split(/\s+/).filter(Boolean).every(word => haystack.includes(word)) && Object.entries(filters).every(([key, values]) => key === omit || !values?.length || values.includes(value(row, key)));
  }
  $: facets = definitions.map(definition => ({ ...definition, values: [...new Set(datasets[dataset].map(row => value(row, definition.key)))].sort((a,b) => definition.key === 'year' ? Number(b)-Number(a) : a.localeCompare(b)).map(option => ({ value: option, selected: selection[definition.key]?.includes(option) ?? false, count: datasets[dataset].filter(row => value(row, definition.key) === option && matches(row, query, selection, definition.key)).length })) }));
  $: filtered = datasets[dataset].filter(row => matches(row, query, selection));
  $: sorted = [...filtered].sort((a,b) => !sort ? 0 : (sort.key === 'filings' ? a.filings-b.filings : a.name.localeCompare(b.name, 'en', { numeric: true })) * (sort.direction === 'asc' ? 1 : -1));
  function reset() { query = ''; selection = {}; }
</script>
<div class="docs-directory-example">
  <p>Try <strong>{dataset === 'people' ? 'Senate' : datasets[dataset][0].name}</strong> in search, open Filters, or switch to list view. Counts and rows update together.</p>
  <p class="docs-example-context">{datasets[dataset].length} selected main-site records, captured {snapshot.capturedOn}. Filters operate on the displayed snapshot fields, including the selected latest-year filing for people—not the person’s complete history. <a href={snapshot.source}>Source export</a></p>
  <IndexControls {facets} {selection} {view} {query} searchLabel={`Search ${labels[dataset]} · ${exampleName}`} resultLabel={`${filtered.length} of ${datasets[dataset].length} sample ${labels[dataset]}`} resultCount={filtered.length} onQuery={next => query = next} onSelection={next => selection = next} onView={next => view = next} />
  {#if !filtered.length}
    <div class="docs-empty-example"><h2>No matching {labels[dataset]}</h2><p>Try another name, year, or affiliation, or clear the search and filters.</p><button class="btn btn-secondary" onclick={reset}>Clear search and filters</button></div>
  {:else if view === 'list'}
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (The named overflow region must be keyboard-scrollable.) -->
    <div class="docs-example-table-scroll" role="region" aria-label={`${exampleName} table`} tabindex="0"><table><caption>{exampleName} · selected records</caption><thead><tr><SortHeader key="name" label={dataset === 'people' ? 'Person' : 'Record'} {sort} onSort={key => sort = { key, direction: sort?.key === key && sort.direction === 'asc' ? 'desc' : 'asc' }} /><th scope="col">Context</th><SortHeader key="filings" label="Filings" numeric {sort} onSort={key => sort = { key, direction: sort?.key === key && sort.direction === 'asc' ? 'desc' : 'asc' }} /></tr></thead><tbody>{#each sorted as row (row.href)}<tr><th scope="row"><a href={row.href}>{row.name}</a></th><td>{row.office || `${row.people?.toLocaleString('en-US')} people in snapshot`}{#if row.party}<br />{row.party}{/if}</td><td class="numeric">{row.filings.toLocaleString('en-US')}</td></tr>{/each}</tbody></table></div>
  {:else}
    <div class="docs-record-grid">{#each sorted as row (row.href)}
      <IndexCard title={row.name} href={row.href} variant={dataset === 'people' ? 'person' : dataset === 'places' ? 'place' : dataset === 'elections' ? 'election' : 'default'} eyebrow={dataset === 'parties' ? 'Published affiliation' : ''} description={row.office || `${row.people?.toLocaleString('en-US')} people in snapshot`} count={`${row.filings.toLocaleString('en-US')} filings`}>
        <svelte:fragment slot="media">{#if dataset === 'people'}<Avatar className="card-avatar" />{/if}</svelte:fragment>
        <svelte:fragment slot="affiliation">{#if row.party}<small class="card-party">{row.party}</small>{/if}</svelte:fragment>
      </IndexCard>
    {/each}</div>
  {/if}
</div>
