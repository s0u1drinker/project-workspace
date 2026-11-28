<script lang="ts">
  import DashboardBlockWrapper from "./DashboardBlockWrapper.svelte";
  import { getSprintStatById } from "$stores";

  const idSprint = $state('1');
  const sprintStat = $derived(getSprintStatById(idSprint));
</script>
  
<DashboardBlockWrapper className="d-block_sprint">
  {#snippet header()}
    Спринт по проекту
  {/snippet}
  {#snippet body()}
    {#if sprintStat}
      <div>{ sprintStat.tasksCount }</div>
      <div>{ sprintStat.daysToDeadline }</div>
      <div>{ sprintStat.percentComplete }</div>
      <div>{ sprintStat.myTasksCount }</div>
      <div>{ sprintStat.myTasksCompleteCount }</div>
    {:else}
      <div>Нет данных о спринте</div>
    {/if}
  {/snippet}
</DashboardBlockWrapper>

<style lang="postcss">
:global(.d-block_sprint) {
  grid-area: sprint;
}
</style>