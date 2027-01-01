<script lang="ts">
  import type { ICircularProgress } from './CircularProgress.types';

  const { value, max, text }: ICircularProgress = $props();
  const label = $derived(text ?? String(value));
  const ratio = $derived(
    max > 0 && Number.isFinite(value) ? Math.min(1, Math.max(0, value / max)) : 0
  );
</script>

<svg
  class="circular-progress"
  viewBox="0 0 100 100"
  role="progressbar"
  aria-label="Выполнение"
  aria-valuenow={ratio * 100}
  aria-valuetext={label}
  stroke={`hsl(${ratio * 150} 75% 42%)`}
  stroke-width="9"
  fill="none"
>
  <circle cx="50" cy="50" r="45" stroke-opacity="0.2" />
  {#if ratio > 0}
    <circle
      cx="50"
      cy="50"
      r="45"
      transform="rotate(-90 50 50)"
      pathLength="100"
      stroke-dasharray={`${ratio * 100} 100`}
      stroke-linecap="round"
    />
  {/if}
  <text
    x="50"
    y="50"
    text-anchor="middle"
    dominant-baseline="central"
    stroke="none"
    font-size="1.5rem"
  >
    {label}
  </text>
</svg>

<style lang="postcss">
.circular-progress {
  display: block;
  width: 7rem;
  max-width: 100%;
  
  text {
    fill: var(--color-text);
    font-weight: 700;
  }
}

</style>
