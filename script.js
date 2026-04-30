const animatedSections = document.querySelectorAll(
  ".hero-copy, .hero-visual, .logos-strip div, .slab-card, .feature-card, .timeline-step, .audience-list article, .cta-copy, .contact-card, .market-lines article, .legal-card"
);

animatedSections.forEach((node) => {
  node.setAttribute("data-reveal", "");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

animatedSections.forEach((node) => observer.observe(node));
