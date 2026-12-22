<script lang="ts">
  import { Logo } from '$layout/Logo';
  import { Breadcrumbs } from '$layout/Breadcrumbs';
  import { NavigationDesktop } from '$layout/Navigation';
</script>

<header class="header">
  <Logo />
  <Breadcrumbs />
  <NavigationDesktop />
</header>

<style lang="postcss">
.header {
  --header-direction: column;
  --header-align: flex-start;

  display: flex;
  flex-direction: var(--header-direction);
  align-items: var(--header-align);
  padding: var(--app-padding);
  height: var(--header-height);
  box-shadow: var(--shadow);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;

  @media (--viewport-sm) {
    --header-direction: row;
    --header-align: center;

    @mixin glass;
  }
}
</style>
