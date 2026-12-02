<script lang="ts">
  import type { IDropdown } from "./Dropdown.types";

  const { items }: IDropdown = $props();
</script>

<select class="dropdown">
  {#each items as item (item.value)}
    <option value={item.value}>{ item.title }</option>
  {/each}
</select>

<style lang="postcss">
.dropdown {}
</style>