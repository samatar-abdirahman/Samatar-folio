
// Portfolio interactions
document.addEventListener("DOMContentLoaded", () => {

  // Current year in footer
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Close mobile navigation after selecting a section
  const navLinks = document.querySelectorAll("#mainNav .nav-link");
  const navCollapse = document.getElementById("mainNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (
        window.bootstrap &&
        navCollapse &&
        navCollapse.classList.contains("show")
      ) {
        const bsCollapse =
          window.bootstrap.Collapse.getOrCreateInstance(navCollapse);

        bsCollapse.hide();
      }
    });
  });

  // Highlight navigation link for the section currently in view
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
              );
            });
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

});
