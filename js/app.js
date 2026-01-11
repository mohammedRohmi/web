(function () {
  const btn = document.getElementById("menuBtn");
  const sidebar = document.querySelector(".sidebar");

  if (!btn || !sidebar) return;

  btn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  // إغلاق عند الضغط خارج السايدبار على الموبايل
  document.addEventListener("click", (e) => {
    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    if (!isMobile) return;

    const clickedInsideSidebar = sidebar.contains(e.target);
    const clickedMenuBtn = btn.contains(e.target);

    if (!clickedInsideSidebar && !clickedMenuBtn) {
      sidebar.classList.remove("open");
    }
  });
})();
