<script lang="ts">
  import SortHeader from '../src/SortHeader.svelte';
  import type { Sort } from '../src/ui-types.js';
  import snapshot from './fixtures/directory-examples.json';
  type Dataset = 'people' | 'parties' | 'places' | 'elections';
  type Row = { name: string; href: string; source: string; [key: string]: string | number };
  type Column = { key: string; label: string; numeric?: boolean };
  export let dataset: Dataset = 'people';
  export let initialSort: Sort | null = null;
  const data: Record<Dataset, Row[]> = { people: snapshot.people, parties: snapshot.parties, places: snapshot.places, elections: snapshot.elections };
  const labels = { people: 'People', parties: 'Parties', places: 'Places', elections: 'Election years' };
  const columns: Record<Dataset, Column[]> = {
    people: [{ key: 'name', label: 'Person' }, { key: 'office', label: 'Office on selected latest-year filing' }, { key: 'party', label: 'Affiliation on that filing' }, { key: 'year', label: 'Latest filing year', numeric: true }, { key: 'filings', label: 'Filings', numeric: true }],
    parties: [{ key: 'name', label: 'Party' }, { key: 'people', label: 'People', numeric: true }, { key: 'year', label: 'Latest filing year', numeric: true }, { key: 'filings', label: 'Filings', numeric: true }],
    places: [{ key: 'name', label: 'Place' }, { key: 'people', label: 'People', numeric: true }, { key: 'year', label: 'Latest filing year', numeric: true }, { key: 'filings', label: 'Filings', numeric: true }],
    elections: [{ key: 'name', label: 'Election year' }, { key: 'people', label: 'People', numeric: true }, { key: 'filings', label: 'Filings', numeric: true }]
  };
  let sort: Sort | null = initialSort;
  let previousDataset = dataset;
  let previousInitial = initialSort;
  $: if (dataset !== previousDataset || initialSort !== previousInitial) {
    previousDataset = dataset;
    previousInitial = initialSort;
    sort = initialSort;
  }
  $: activeColumns = columns[dataset];
  $: sorted = [...data[dataset]].sort((a, b) => {
    if (!sort) return 0;
    const x = a[sort.key], y = b[sort.key];
    const comparison = typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''), 'en', { numeric: true, sensitivity: 'base' });
    return sort.direction === 'asc' ? comparison : -comparison;
  });
  $: sortingDescription = sort ? `${activeColumns.find(column => column.key === sort?.key)?.label ?? sort.key}, ${sort.direction === 'asc' ? 'ascending' : 'descending'}` : 'source order';
  function updateSort(key: string) {
    sort = { key, direction: sort?.key === key && sort.direction === 'asc' ? 'desc' : 'asc' };
  }
  function format(row: Row, key: string) {
    const value = row[key];
    return typeof value === 'number' && key !== 'year' ? new Intl.NumberFormat('en-US').format(value) : String(value ?? 'Not reported');
  }
</script>
<div class="docs-sort-example">
  <p>Click a column heading to sort; click it again to reverse the order. Try <strong>Filings</strong> to compare numeric counts.</p>
  <p class="docs-example-context">A small selection of main-site records, captured {snapshot.capturedOn}. Counts cover the exported filing snapshot, not votes or certified results. <a href={snapshot.source}>Full website export</a> · <a href={`https://www.electionsutah.org/${dataset}/`}>Browse {labels[dataset].toLowerCase()}</a></p>
  <p role="status">Current order: {sortingDescription}.</p>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (The named overflow region must be keyboard-scrollable.) -->
  <div class="docs-example-table-scroll" role="region" aria-label={`${labels[dataset]} example table`} tabindex="0">
    <table>
      <caption>{labels[dataset]} · documentation snapshot</caption>
      <thead><tr>{#each activeColumns as column (column.key)}<SortHeader key={column.key} label={column.label} numeric={column.numeric ?? false} {sort} onSort={updateSort} />{/each}<th scope="col">Source record</th></tr></thead>
      <tbody>{#each sorted as row (row.href)}<tr>
        {#each activeColumns as column (column.key)}
          {#if column.key === 'name'}<th scope="row"><a href={row.href}>{row.name}</a></th>
          {:else}<td class:numeric={column.numeric}>{format(row, column.key)}</td>{/if}
        {/each}
        <td><a href={row.source}>Original filing source<span class="sr-only"> for {row.name}</span></a></td>
      </tr>{/each}</tbody>
    </table>
  </div>
</div>
