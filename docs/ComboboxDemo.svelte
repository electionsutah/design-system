<script lang="ts">
  import Combobox from '../src/Combobox.svelte';
  export let id = 'example-combobox';
  export let label = 'Choose a place';
  export let value = '';
  export let options: { value: string; label: string; description?: string; searchText?: string }[] = [
    { value: 'one', label: 'Example city', description: 'Illustrative option' },
    { value: 'two', label: 'Another place' }
  ];
</script>
<div style="max-width:480px">
  <Combobox {id} {label} {options} {value} onSelect={next => value = next} />
  <p role="status">Selected: {options.find(option => option.value === value)?.label || 'None'}</p>
</div>
