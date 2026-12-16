<script lang="ts">
  import type { IInputCheckbox } from './Input.types';

  let {
    children,
    checked = $bindable(false),
    label,
    ...props
  }: IInputCheckbox = $props();
</script>

<label class="input_checkbox">
  <input
    type="checkbox"
    class="input_checkbox__checkbox"
    bind:checked
    {...props}
  />
  <span>
    {#if label}
      {label}
    {:else}
      {@render children?.()}
    {/if}
  </span>
</label>

<style lang="postcss">
@import './Input.postcss';

.input_checkbox {
  display: inline-grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: var(--indent-half);
  cursor: pointer;
  user-select: none;
  width: fit-content;

  &__checkbox {
    --checkbox-size: 1.125rem;

    width: var(--checkbox-size);
    height: var(--checkbox-size);
    cursor: inherit;

    @mixin focus;
  }
}
</style>