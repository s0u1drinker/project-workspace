<script lang="ts">
  import { UserIdentity } from '$features/session/UserIdentity';
  import { UserNavigation } from '$features/session/UserNavigation';
  import { Separator } from '$ui';

  let userMenu: HTMLDivElement;

  const closeMenu = () => userMenu?.hidePopover();
</script>

<div
  class="user-menu"
  id="userMenu"
  bind:this={userMenu}
  popover
>
  <UserIdentity />
  <Separator />
  <UserNavigation onNavigate={closeMenu} />
</div>

<style lang="postcss">
.user-menu {
  display: none;
  position-anchor: --anchor-user-button;
  top: anchor(inside);
  left: anchor(inside);
  flex-direction: column;
  transition:
    opacity var(--transition-base),
    display var(--transition-discrete);
  opacity: 0;
  width: anchor-size(width);
  border: 0 none;
  border-radius: var(--radius);
  padding: var(--indent-half) var(--indent) var(--indent);
  box-shadow: var(--shadow-md);

  &:popover-open {
    display: flex;
    opacity: 1;
  }

  :global(.user-identity) {
    color: var(--color-black);
  }
}

@starting-style {
  .user-menu {
    opacity: 0;
    display: none;
  }
}
</style>
