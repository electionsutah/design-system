<script lang="ts">
 import Affiliation from '../src/Affiliation.svelte';
 import ResultRow from '../src/ResultRow.svelte';
</script>
<div class="demo-stack"><p>Illustrative data — these are not election returns.</p><Affiliation label="Democratic" party="democratic"/><Affiliation label="Republican" party="republican"/><Affiliation label="Nonpartisan" party="nonpartisan"/><ResultRow name="Example candidate A" votes={6200} total={10000} party="democratic"/><ResultRow name="Example candidate B" votes={3800} total={10000} party="republican"/></div>
