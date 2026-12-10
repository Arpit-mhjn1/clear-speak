// Shared responsive sidebar toggle controller for ClearSpeak workspace views
(function () {
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');

  if (!sidebar || !sidebarToggle) return;

  let userToggled = false;
  let lastIsMobile = window.innerWidth <= 820;

  if (lastIsMobile) {
    sidebar.classList.add('hidden');
  }

  function syncBackdrop() {
    if (!sidebarBackdrop) return;
    const isMobile = window.innerWidth <= 820;
    const isOpen = !sidebar.classList.contains('hidden');
    sidebarBackdrop.classList.toggle('active', isMobile && isOpen);
  }

  sidebarToggle.addEventListener('click', () => {
    userToggled = true;
    sidebar.classList.toggle('hidden');
    syncBackdrop();
  });

  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener('click', () => {
      sidebar.classList.add('hidden');
      syncBackdrop();
    });
  }

  window.addEventListener('resize', () => {
    const isMobile = window.innerWidth <= 820;
    if (isMobile !== lastIsMobile) {
      lastIsMobile = isMobile;
      if (!userToggled) {
        sidebar.classList.toggle('hidden', isMobile);
      }
    }
    syncBackdrop();
  });
})();
