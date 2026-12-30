<script lang="ts">
  import { Icon } from "$components/ui";
  import { POSITION } from "$constants";
  import type { ITextBlock } from "./TextBlock.types";

  const {
    text,
    value,
    icon,
    textPosition = POSITION.top
  }: ITextBlock = $props();
  const isReversed = $derived(textPosition === POSITION.bottom);
</script>

<div
  class="text-block"
  class:text-block_reversed={isReversed}
>
  <div class="text-block__text">
    {#if icon}
      <Icon {icon} />
    {/if}
    {text}
  </div>
  <div class="text-block__value">{value}</div>
</div>

<style lang="postcss">
.text-block {
  --block-padding: var(--indent);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: calc(var(--block-padding) / 2);
  padding: var(--block-padding);

  &_reversed {
    flex-direction: column-reverse;
  }

  &__text {
    color: var(--color-text-secondary);
    display: flex;
    align-items: center;
    gap: var(--indent-quarter);
  }

  &__value {
    font-size: 2rem;
    line-height: 1;
    font-weight: bold;
  }
}
</style>