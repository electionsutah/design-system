<script lang="ts">
  import { tokens } from '../src/tokens.js';
  export let group = 'all';
  let query = '';
  $: entries = Object.entries(tokens).filter(([name]) => (group === 'all' || name.startsWith(`--${group}-`)) && name.includes(query.toLowerCase()));
</script>
<label class="token-search">Filter tokens<input type="search" bind:value={query} placeholder="Search token names" /></label>
<p aria-live="polite">{entries.length} tokens{query ? ` matching “${query}”` : ''}</p>
{#if entries.length === 0}<p>No tokens found. Try a shorter name or clear the search.</p>{/if}
<ul class="token-grid">{#each entries as [name, value]}
  <li>
    {#if name.startsWith('--color-')}<div class="token-swatch" aria-hidden="true"><span style:background={value}></span></div>
    {:else if name.startsWith('--space-')}<div class="token-spacing" style:width={value} aria-hidden="true"></div>
    {:else if name.startsWith('--font-')}<span style:font-family={value} style:font-size="24px">Utah votes</span>
    {:else if name.startsWith('--text-') && /^\d+px$/.test(value)}<span style:font-size={value}>Utah votes</span>
    {:else if name.startsWith('--radius-')}<div style:border-radius={value} style:background="var(--color-blue-tint)" style:height="48px" style:border="1px solid var(--color-blue)"></div>
    {:else if name.startsWith('--shadow-')}<div style:box-shadow={value} style:height="48px" style:background="var(--color-paper)"></div>
    {:else if name.startsWith('--photo-')}<div class="token-swatch" style:background-image={value}></div>
    {:else if /^(--layout-|--size-|--container-|--border-)/.test(name)}<div class="token-measure" aria-hidden="true"><span style:width={value}></span></div>
    {:else}<div class="token-expression">{value}</div>{/if}
    <code>{name}</code><small>{value}</small>
  </li>
{/each}</ul>
