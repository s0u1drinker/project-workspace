<script lang="ts">
  import { APP_NAME, ICON_MAP } from "$constants";
  import { Icon } from '$components';
  import type { ILogo } from "./Logo.types";

  const { size }: ILogo = $props();

  const classSize = $derived(size && `logo_${size}`);

  const logoText = $derived(APP_NAME.split('s'));
</script>

<div class={[ 'logo', classSize ]}>
  {logoText[0]}
  <Icon
    class="logo__icon"
    icon={ICON_MAP.local('logo')}
    size="1.5rem"
  />
  {logoText[1]}
</div>

<style lang="postcss">
.logo {
  --logo-size: 1.25rem;

  font-weight: bold;
  font-size: var(--logo-size);
  display: flex;
  align-items: center;

  &_sm {
    --logo-size: 1rem;
  }

  &_lg {
    --logo-size: 1.5rem;
  }

  :global(&__icon) {
    margin-right: -3px;
    margin-left: -2px;
  }
}
</style>