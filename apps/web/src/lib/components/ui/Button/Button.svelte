<script lang="ts">
  import { Icon } from "$components/ui/Icon";
  import { COMPONENT, BUTTON_CLASS, BUTTON_VARIANT_DEFAULT, BUTTON_COLOR_PRIMARY } from '$constants';
  import type { IButton } from "./Button.types";

  const {
    children,
    type = COMPONENT.CLASS.button,
    color = BUTTON_COLOR_PRIMARY,
    variant = BUTTON_VARIANT_DEFAULT,
    formAction,
    rounded,
    elevated,
    circle,
    iconLeft,
    iconRight,
    iconColor,
    text,
    size,
    ...props
  }: IButton = $props();
  const buttonColor = $derived(color !== BUTTON_COLOR_PRIMARY ? `${COMPONENT.CLASS.button}_${color}` : null);
  const buttonVariant = $derived(variant !== BUTTON_VARIANT_DEFAULT ? `${COMPONENT.CLASS.button}_${variant}` : null);
  const buttonRounded = $derived(rounded && BUTTON_CLASS.rounded);
  const buttonElevated = $derived(elevated && BUTTON_CLASS.elevated);
  const buttonSize = $derived(size && `${COMPONENT.CLASS.button}_${size}`);
  const buttonCircle = $derived(circle && BUTTON_CLASS.circle);
  const className = $derived([
    COMPONENT.CLASS.button,
    buttonColor,
    buttonVariant,
    buttonRounded,
    buttonElevated,
    buttonSize,
    buttonCircle,
    props.className
  ]);
  const handleCLick = () => props?.onClick && props.onClick();
</script>

<button
  class={className}
  type={type}
  disabled={props.disabled}
  formaction={formAction}
  onclick={handleCLick}
  {...props}
>
  {#if children}
    {@render children()}
  {:else}
    {#if iconLeft}
      <Icon
        icon={iconLeft}
        color={iconColor}
        aria-hidden="true"
      />
    {/if}
    {#if text}
      <span>
        { text }
      </span>
    {/if}
    {#if iconRight}
      <Icon
        icon={iconRight}
        color={iconColor}
        aria-hidden="true"
      />
    {/if}
  {/if}
</button>

<style lang="postcss">
.button {
  --button-gap: var(--indent-quarter);
  --button-padding: var(--indent-half) var(--indent);
  --button-border-radius: var(--radius);
  --button-bg-color: var(--color-primary);
  --button-txt-color: var(--color-white);
  --button-line-height: 1.15;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-sizing: border-box;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  gap: var(--button-gap);
  padding: var(--button-padding);
  border: var(--border-thick) transparent;
  border-radius: var(--button-border-radius);
  background-color: var(--button-bg-color);
  color: var(--button-txt-color);
  line-height: var(--button-line-height);
  transition:
    color var(--transition-base),
    background-color var(--transition-base),
    transform var(--transition-base);

  @media (--viewport-sm) {
    --button-line-height: var(--base-line-height);
  }

  &:active:not(:disabled) {
    transform: scale(0.95);
  }

  @mixin focus var(--button-bg-color);

  @mixin hover {
    background-color: hsl(from var(--button-bg-color) h s calc(l - 10));
  }

  &:disabled {
    @mixin disabled;
  }

  &_elevated {
    box-shadow: var(--shadow);
  }

  &_rounded {
    --button-border-radius: var(--radius-full);
  }

  &_circle {
    --button-border-radius: var(--radius-full);
    --button-padding: var(--indent-half);
  }

  &_small {
    --button-padding: var(--indent-quarter);
  }

  &_large {
    --button-padding: var(--indent-three-quarters) var(--indent-and-half);
  }

  &_secondary {
    --button-bg-color: var(--color-secondary);
  }

  &_danger {
    --button-bg-color: var(--color-danger);
  }

  &_success {
    --button-bg-color: var(--color-success);
  }

  &_warning {
    --button-bg-color: var(--color-warning);
  }

  &_gray {
    --button-bg-color: var(--color-gray);
  }

  &_outline {
    border-color: var(--button-bg-color);
    background-color: transparent;
    color: var(--button-bg-color);

    @mixin hover {
      background-color: var(--button-bg-color);
      color: var(--color-white);
    }
  }

  &_plain {
    color: var(--button-bg-color);
    background-color: var(--color-bg-body);

    @mixin hover {
      background-color: color-mix(in oklab, var(--button-bg-color) 15%, white);
    }
  }
}
</style>