<script lang="ts">
  import {
    DashboardBlockSprint,
    DashboardBlockNearestTasks,
    DashboardBlockLastChanges,
    DashboardBlockProjects
  } from "./blocks";
</script>

<div class="d-grid">
  <DashboardBlockSprint />
  <DashboardBlockNearestTasks />
  <DashboardBlockLastChanges />
  <DashboardBlockProjects />
</div>

<style lang="postcss">
.d-grid {
  display: grid;
  gap: var(--app-padding);
  grid-template-columns: 1;
  grid-template-areas:
    "sprint"
    "tasks"
    "events"
    "projects";
  align-items: stretch;
  margin-top: calc(var(--app-padding) * 2);

  @media (--viewport-lg) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-areas:
      "sprint sprint sprint"
      "tasks events projects";
  }
}
</style>