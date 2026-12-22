<script lang="ts">
  import { UserButton } from '$features/session/UserButton';
  import { UserMenu } from '$features/session/UserMenu';
  
</script>

<div class="user-info">
  <UserButton />
  <UserMenu />
</div>

<style lang="postcss">
.user-info {
  display: flex;
  position: relative;
  min-width: 11rem;
}
</style>
