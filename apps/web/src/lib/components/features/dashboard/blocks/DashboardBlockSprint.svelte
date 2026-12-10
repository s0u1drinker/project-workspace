<script lang="ts">
  import { Dropdown } from "$components/ui";
  import DashboardBlockWrapper from "./DashboardBlockWrapper.svelte";
  import { projects, getSprintStatById, getIdCurrentSprintByIdProject } from "$stores";

  const projectsList = $derived(projects.map((project) => ({
    title: project.name,
    value: project.id
  })));
  let idProject = $derived(projectsList[0].value);
  const idSprint = $derived(getIdCurrentSprintByIdProject(idProject));
  const sprintStat = $derived(idSprint && getSprintStatById(idSprint));
</script>
  
<DashboardBlockWrapper className="d-block_sprint">
  {#snippet header()}
    <h2>Спринт по проекту</h2>
    <Dropdown
      items={projectsList}
      bind:selectedItem={idProject}
    />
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