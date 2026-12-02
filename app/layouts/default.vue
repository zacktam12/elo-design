<template>
  <div class="flex min-h-dvh flex-col bg-ivory text-espresso">
    <LayoutAnnouncementBar />
    <NavigationSiteHeader />
    <NavigationMobileNavDrawer />

    <main class="flex-1">
      <slot />
    </main>

    <LayoutSiteFooter />
  </div>
</template>
