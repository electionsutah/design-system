<script lang="ts">
  import Button from '../src/Button.svelte';
  import EvidencePopover from '../src/EvidencePopover.svelte';
  export let id = 'sample-evidence';
  export let title = 'Sources and notes';
</script>
<Button variant="secondary" popovertarget={id}>Sources and notes</Button>
<EvidencePopover {id} {title}><p>Demonstration content. Cite the exact source alongside each claim and include its publication or retrieval date.</p><p><a href="https://vote.utah.gov/">Utah Lieutenant Governor’s election office</a></p></EvidencePopover>
