<script lang="ts">
  import { Header, NavigationMobile } from "$components";
  let { children } = $props();
</script>

<div class="app-layout">
  <Header />

  <main class="app-layout__content">
    {@render children()}
  </main>

  <NavigationMobile />
</div>

<style lang="postcss">
  .app-layout {
    --header-height: auto;

    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    position: relative;

    @media (--viewport-sm) {
      --header-height: 80px;
    }

    &__content {
      margin-top: var(--header-height);
      padding: var(--app-padding);
      flex: 1;
      background: 
        conic-gradient(from 45deg at 75% 75%, 
          var(--color-primary-30-tr) 121deg, var(--color-primary-10-tr) 0% 50%, 
          var(--color-primary-5-tr) 0% calc(180deg + 121deg), var(--color-primary-15-tr) 0%);
    }
  }
</style>