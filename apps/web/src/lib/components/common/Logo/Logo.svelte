<script lang="ts">
  import { resolve } from '$app/paths';
  import { APP_NAME, ICON_MAP, COMPONENT, NAVIGATION } from "$constants";
  import { Icon } from '$components/ui';
  import type { ILogo } from "./Logo.types";

  const { size }: ILogo = $props();
  const classSize = $derived(size && `${COMPONENT.CLASS.logo}_${size}`);
  const logoText = $derived(APP_NAME.split('s'));
</script>

<a
  href={resolve(NAVIGATION.index.path)}
  class={[ COMPONENT.CLASS.logo, classSize ]}
>
  {logoText[0]}
  <Icon
    class="logo__icon"
    icon={ICON_MAP.local(COMPONENT.CLASS.logo)}
    size="1.5rem"
  />
  {logoText[1]}
</a>

<style lang="postcss">
.logo {
  --logo-size: 1.25rem;

  font-weight: bold;
  font-size: var(--logo-size);
  display: flex;
  align-items: center;
  color: var(--color-text);
  transition: color var(--transition-base);

  @mixin hover {
    text-decoration: none;
    color: var(--color-svelte);
  }

  &:visited {
    color: var(--color-text);
  }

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