<script lang="ts">
 import Card from '../src/Card.svelte';
 export let title = 'Explore Utah elections';
 export let eyebrow = 'Election archive';
 export let href = 'https://www.electionsutah.org/elections/';
</script>
<Card {title} {eyebrow} {href}><p>Find candidates, contests, and source records across election years.</p></Card>
