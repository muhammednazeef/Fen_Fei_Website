(() => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Progressive scroll reveal for below-the-fold sections
  const revealElements = document.querySelectorAll(".reveal");

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealElements.length) {
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportHeight * 0.92) {
        el.classList.add("reveal--pending");
      }
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("reveal--pending");
          entry.target.classList.add("reveal--visible");
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => {
      if (el.classList.contains("reveal--pending")) {
        observer.observe(el);
      }
    });
  }
})();
