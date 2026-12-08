<script lang="ts">
 import Card from '../src/Card.svelte';
 export let title = 'Explore Utah elections';
 export let eyebrow = 'Election archive';
 export let href = 'https://www.electionsutah.org/elections/';
  export let description = 'Find candidates, contests, and source records across election years.';
</script>
<div class="docs-search-example"><Card {title} {eyebrow} {href}><p>{description}</p></Card></div>
