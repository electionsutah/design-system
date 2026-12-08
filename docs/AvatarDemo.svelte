<script lang="ts">
  import Avatar from '../src/Avatar.svelte';
  import photo from './fixtures/avatar-photo.json';
  export let withPhoto = true;
  export let size = 72;
  export let standalone = false;
</script>
<div class="docs-avatar-example" style:--example-avatar-size={`${Math.max(32, Math.min(144, size))}px`}>
  <div class="docs-avatar-row">
    <Avatar src={withPhoto ? photo.src : undefined} alt={standalone ? 'John Curtis' : ''} />
    {#if !standalone}<div><a href="https://www.electionsutah.org/people/john-curtis/"><strong>John Curtis</strong></a><p>Person record · main-site example</p></div>{/if}
  </div>
  <p class="docs-example-context">{withPhoto ? 'Photo supplied by the consuming application.' : 'Photo intentionally omitted to show the fallback; this does not claim that the person lacks a photo.'} {standalone ? 'The standalone image has alt text.' : 'The avatar is decorative because the name is adjacent.'}</p>
  {#if withPhoto}<p class="docs-example-credit"><a href={photo.sourceUrl}>{photo.title}</a> · {photo.artist} · {photo.license}. Same file used by the main site.</p>{/if}
</div>
