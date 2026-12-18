<script lang="ts">
  import { resolve } from '$app/paths';
  import { Icon } from '$components/ui';
  import DashboardBlockWrapper from "./DashboardBlockWrapper.svelte";
  import type { IDashboardBlockList } from './../types';

  const props: IDashboardBlockList = $props();
</script>
  
<DashboardBlockWrapper className="d-block_list">
  {#snippet header()}
    <div class="d-block_list__header-text-wrapper">
      <Icon icon={props.icon} size="1.25rem" />
      <h3 class="d-block_list__header-text">{ props.headerText }</h3>
    </div>
    <div class="d-block_list__header-link">
      <a
        href={resolve(props.link)}
        class="d-block-link"
      >{props.linkText} &rarr;</a>
    </div>
  {/snippet}
  {#snippet body()}
    {#each props.items as item (item)}
      {@render props.listItem(item)}
    {/each}
  {/snippet}
</DashboardBlockWrapper>

<style lang="postcss">
.d-block_list {
  &__header-text-wrapper {
    display: flex;
    gap: var(--indent-half);
    align-items: center;
  }

  &__header-text {
    line-height: 1;
  }
}
</style>