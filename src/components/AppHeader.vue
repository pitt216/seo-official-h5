<template>
  <header class="app-header">
    <div class="app-header__inner">
      <router-link class="app-header__brand" to="/">Bridyra Official</router-link>
      <nav class="app-header__nav" aria-label="Primary navigation">
        <router-link to="/">Home</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  height: 72px;
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid #eceff3;
  backdrop-filter: blur(16px);

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: min(1280px, calc(100% - 64px));
    height: 100%;
    margin: 0 auto;
  }

  &__brand {
    font-size: 20px;
    font-weight: 700;
    color: #101114;
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 32px;
    font-size: 15px;
    color: #575d69;
  }
}
</style>
