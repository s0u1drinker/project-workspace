<script lang="ts">
  import { INPUT_PLACEHOLDER, ICON_MAP, INPUT_TYPE } from "$lib/constants";
  import { Button } from '$components/ui';
  import InputWrapper from "./InputWrapper.svelte";
  import type { TIconName } from "$lib/types";
  import type { IInputPassword } from "./Input.types";

  let {
    value = $bindable(),
    placeholder = INPUT_PLACEHOLDER.password,
    icon,
    ...props
  }: IInputPassword = $props();
  let showPassword: boolean = $state(false);

  const iconName: TIconName = $derived(showPassword ? ICON_MAP.local('eye-slashed') : ICON_MAP.local('eye-open'));
  const inputType = $derived(showPassword ? INPUT_TYPE.text : INPUT_TYPE.password);
  const ariaLabel = $derived(showPassword ? 'Скрыть пароль' : 'Показать пароль');

  const changeVision = () => showPassword = !showPassword
</script>

<InputWrapper className="input_password" {icon}>
  <input
    type={inputType}
    {placeholder}
    bind:value={value}
    {...props}
  />
  <Button
    variant="plain"
    size="small"
    color="gray"
    iconLeft={iconName}
    onClick={changeVision}
    aria-label={ariaLabel}
    circle
  />
</InputWrapper>

<style lang="postcss">
@import './Input.postcss';

:global(.input_password) {
  padding-right: var(--input-padding);
}
</style>
