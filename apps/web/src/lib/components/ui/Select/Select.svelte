<script lang="ts">
  import type { ISelect } from "./Select.types";

  let {
    options,
    value = $bindable(),
    placeholder = '',
    ...props
  }: ISelect = $props();
</script>

<select
  class="dropdown"
  bind:value={value}
  disabled={props.disabled}
>
  {#if placeholder}
    <option
      class="dropdown__placeholder"
      value="-1"
      disabled
    >{placeholder}</option>
  {/if}
  {#each options as option (option.value)}
    <option
      class="dropdown__option"
      value={option.value}
      disabled={option.disabled}
    >{ option.label }</option>
  {/each}
</select>

<style lang="postcss">
.dropdown {
  --dropdown-border-color: var(--color-gray);
  --dropdown-color-disabled: var(--color-gray);
  --dropdown-padding: var(--indent-three-quarters);
  --dropdown-padding-half: calc(var(--dropdown-padding) / 2);

  appearance: base-select;
  padding: var(--dropdown-padding);
  border: var(--border) var(--dropdown-border-color);
  border-radius: var(--radius);
  min-width: 11rem;
  transition: background-color var(--transition-base);

  @mixin hover {
    background-color: var(--color-primary-15-tr);
    cursor: pointer;
  }

  &::picker(select) {
    color: var(--color-text);
    appearance: base-select;
    border: var(--border) var(--dropdown-border-color);
    border-radius: var(--radius);
    opacity: 0;
    translate: 0 .5rem;
    padding: var(--dropdown-padding-half);
    box-shadow: var(--shadow-md);
    transition:
      opacity var(--transition-base),
      translate var(--transition-base),
      display var(--transition-discrete),
      overlay var(--transition-discrete);
  }

  &::picker-icon {
    content: url("./../../../assets/icons/chevron-down.svg");
    transition: rotate var(--transition-base);
  }

  &:disabled {
    &::picker-icon {
      stroke: var(--dropdown-color-disabled);
    }
  }

  &:open {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;

    &::picker(select) {
      border-top-left-radius: 0;
      border-top-right-radius: 0;
      opacity: 1;
      translate: 0;
      border-top: 0 none;
    }

    &::picker-icon {
      rotate: .25turn;
    }
  }

  &__placeholder {
    font-style: italic;
    color: var(--color-gray);
  }

  &__option {
    padding: var(--dropdown-padding-half);
    border-radius: calc(var(--radius) - var(--dropdown-padding-half));
    transition: background-color var(--transition-base);

    &:checked {
      background-color: var(--color-primary-30-tr);
      pointer-events: none;
    }

    &:disabled {
      color: var(--dropdown-color-disabled);
    }

    @mixin hover {
      background-color: var(--color-primary-15-tr);
      cursor: pointer;
    }

    &::checkmark {
      display: none;
    }

    & + & {
      margin-block-start: var(--dropdown-padding-half);
    }
  }
}

@starting-style {
  .dropdown:open::picker(select) {
    opacity: 0;
  }
}
</style>