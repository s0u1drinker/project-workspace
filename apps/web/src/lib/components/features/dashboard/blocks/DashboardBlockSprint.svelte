<script lang="ts">
  import { Select, CircularProgress } from "$ui";
  import { TextBlock } from '$common';
  import DashboardBlockWrapper from "./DashboardBlockWrapper.svelte";
  import { projects, getSprintStatById, getIdCurrentSprintByIdProject } from "$stores";

  const projectsList = $derived(projects.map((project) => ({
    label: project.name,
    value: project.id
  })));
  let idProject = $derived(projectsList[0].value);
  const idSprint = $derived(getIdCurrentSprintByIdProject(idProject));
  const sprintStat = $derived(idSprint && getSprintStatById(idSprint));
</script>
  
<DashboardBlockWrapper className="d-block_sprint">
  {#snippet header()}
    <div class="d-block_sprint__header">
      <h2>Спринт по проекту</h2>
      <Select
        options={projectsList}
        bind:value={idProject}
      />
    </div>
  {/snippet}
  {#snippet body()}
    <div class="d-block_sprint__body">
      {#if sprintStat}
        <TextBlock
          text='Всего задач'
          value={sprintStat.tasksCount}
        />
        <TextBlock
          text='Дней до окончания'
          value={sprintStat.daysToDeadline}
          icon='local:calendar'
        />
        <div>
          <div>Выполнение спринта</div>
          <CircularProgress
            value={sprintStat.percentComplete}
            max={100}
            text={`${sprintStat.percentComplete}%`}
          />
        </div>
        <TextBlock
          text='Мои задачи'
          value={sprintStat.myTasksCount}
        />
        <TextBlock
          text='Из них выполнено'
          value={sprintStat.myTasksCompleteCount}
        />
      {:else}
        <span class="d-block_sprint__no-data">Нет данных о спринте</span>
      {/if}
    </div>
  {/snippet}
</DashboardBlockWrapper>

<style lang="postcss">
:global(.d-block_sprint) {
  grid-area: sprint;
}

.d-block_sprint {
  &__header {
    display: flex;
    gap: var(--indent);
    align-items: center;
  }

  &__body {
    display: flex;
    gap: var(--indent);
    justify-content: space-between;
  }

  &__no-data {
    font-weight: bold;
    font-size: 1.25rem;
  }
}
</style>
