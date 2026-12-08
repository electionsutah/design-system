<script lang="ts">
  import IndexHeader from '../src/IndexHeader.svelte';
  import photos from './fixtures/index-header-images.json';
  export let directory: keyof typeof photos = 'people';
  export let title = 'People';
  export let intro = 'Every person in the combined Utah election archive.';
  export let eyebrow = 'Election archive';
  export let withPhoto = true;
  $: photo = photos[directory];
</script>
<div class="docs-index-header-demo">
  <IndexHeader {title} {intro} {eyebrow} photo={withPhoto ? photo : undefined} filterId={`docs-${directory}-${withPhoto ? 'photo' : 'plain'}`} />
  <p class="docs-example-context">Page heading from the <a href={`https://www.electionsutah.org/${directory}/`}>main site’s {title.toLowerCase()} directory</a>. This introduces the page; table-column sorting belongs to SortHeader.</p>
  {#if withPhoto}<p class="docs-example-credit">Decorative photo: <a href={photo.sourceUrl}>{photo.title}</a> · {photo.artist} · <a href={photo.licenseUrl}>{photo.license}</a>. Same asset as the main site; the image does not establish the location of the records.</p>{/if}
</div>
