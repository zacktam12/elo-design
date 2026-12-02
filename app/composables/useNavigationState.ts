export function useNavigationState() {
  const isMobileDrawerOpen = useState<boolean>('nav-mobile-drawer', () => false)
  const isScrolled = useState<boolean>('nav-is-scrolled', () => false)
  const isAnnouncementVisible = useState<boolean>('nav-announcement-visible', () => true)

  const openMobileDrawer = () => {
    isMobileDrawerOpen.value = true
  }

  const closeMobileDrawer = () => {
    isMobileDrawerOpen.value = false
  }

  const toggleMobileDrawer = () => {
    isMobileDrawerOpen.value = !isMobileDrawerOpen.value
  }

  const dismissAnnouncement = () => {
    isAnnouncementVisible.value = false
  }

  return {
    isMobileDrawerOpen,
    isScrolled,
    isAnnouncementVisible,
    openMobileDrawer,
    closeMobileDrawer,
    toggleMobileDrawer,
    dismissAnnouncement,
  }
}
