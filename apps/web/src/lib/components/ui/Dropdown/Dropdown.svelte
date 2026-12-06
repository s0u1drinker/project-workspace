<script lang="ts">
  import type { IDropdown } from "./Dropdown.types";

  let {
    items,
    selectedItem = $bindable()
  }: IDropdown = $props();
</script>

<select
  class="dropdown"
  bind:value={selectedItem}
>
  {#each items as item (item.value)}
    <option value={item.value}>{ item.title }</option>
  {/each}
</select>

<style lang="postcss">
.dropdown {}
</style>