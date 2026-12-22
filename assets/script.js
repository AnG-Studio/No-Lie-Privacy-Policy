(() => {
  const progressBar = document.querySelector(".progress span");
  const toTop = document.querySelector(".to-top");
  const sections = Array.from(document.querySelectorAll(".sec[id]"));
  const tocLinks = Array.from(document.querySelectorAll(".toc a"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const onScroll = () => {
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    const y = window.scrollY || root.scrollTop;

    if (progressBar) {
      progressBar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";
    }
    if (toTop) {
      toTop.classList.toggle("is-visible", y > 640);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  if ("IntersectionObserver" in window && sections.length && tocLinks.length) {
    const setActive = (id) => {
      tocLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.target.offsetTop - b.target.offsetTop);
        if (visible.length) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
