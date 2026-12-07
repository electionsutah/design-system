<script lang="ts">
  import { designColors } from './tokens.js';
  export let label: string;
  export let party: 'democratic' | 'republican' | 'forward' | 'libertarian' | 'constitution' | 'party-green' | 'independent-american' | 'united-utah' | 'unaffiliated' | 'nonpartisan' = 'nonpartisan';
</script>
<span class="elut-affiliation" style:--affiliation-color={designColors[party]}>{label}</span>
