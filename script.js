
function app() {
  return {
    // Application states
    dark: false,
    mm: false,
    sc: false,
    s: 'hero',

    // Initialize application
    init() {

      // ==============================
      // DARK MODE
      // ==============================

      this.dark =
        localStorage.getItem('theme') === 'dark' ||
        (
          !localStorage.getItem('theme') &&
          window.matchMedia('(prefers-color-scheme: dark)').matches
        );

      // Save theme preference
      this.$watch('dark', value => {
        localStorage.setItem('theme', value ? 'dark' : 'light');
      });

      // ==============================
      // SCROLL TRACKING
      // ==============================

      window.addEventListener('scroll', () => {
        this.sc = window.scrollY > 20;
        this.updateSection();
      }, {
        passive: true
      });

      // ==============================
      // REVEAL ANIMATION
      // ==============================

      const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add('in');

            // Stop observing after reveal
            observer.unobserve(entry.target);
          }

        });

      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      });

      // Observe all reveal elements
      document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
      });

      // ==============================
      // AUTOMATIC COPYRIGHT YEAR
      // ==============================

      document.getElementById('yr').textContent =
        new Date().getFullYear();

    },

    // ==============================
    // ACTIVE NAVIGATION SECTION
    // ==============================

    updateSection() {

      // Check whether user reached page bottom
      const atBottom =
        (window.innerHeight + window.scrollY) >=
        document.body.scrollHeight - 60;

      if (atBottom) {
        this.s = 'contact';
        return;
      }

      // Section checking order
      const ids = [
        'contact',
        'reviews',
        'about',
        'projects',
        'services',
        'hero'
      ];

      for (const id of ids) {

        const element = document.getElementById(id);

        if (
          element &&
          window.scrollY >= element.offsetTop - 130
        ) {
          this.s = id;
          return;
        }

      }

    }

  };
}
