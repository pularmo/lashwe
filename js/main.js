/* Lashify Me - interactions */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Auto-scroll to top on internal navigation
  // (When the page loads, force-scroll to top — handles browser restoring scroll.)
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  // 2. Mobile menu toggle
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.menu-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('menu-open');
      toggle.classList.toggle('is-open');
      const open = nav.classList.contains('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(a => {
      a.addEventListener('click', () => {
        nav.classList.remove('menu-open');
        toggle.classList.remove('is-open');
      });
    });
  }

  // 3. Sticky nav style on scroll
  const onScroll = () => {
    if (!nav) return;
    if (window.scrollY > 30) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    const top = document.querySelector('.to-top');
    if (top) {
      if (window.scrollY > 600) top.classList.add('show');
      else top.classList.remove('show');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 4. Back-to-top button
  const top = document.querySelector('.to-top');
  if (top) {
    top.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Reveal-on-scroll animations
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  // 6. Scroll-to-top before navigating to another page
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    const isInternal =
      !href.startsWith('http') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      !href.startsWith('#');
    if (!isInternal) return;
    a.addEventListener('click', () => {
      // store a flag so the next page can know we navigated
      try { sessionStorage.setItem('lm_nav', '1'); } catch (e) {}
    });
  });

  // 7. Preload all referenced images so navigation between pages feels instant
  const preload = [
    'assets/logo.svg',
    'assets/favicon.svg',
    'assets/hero-home.svg',
    'assets/hero-services.svg',
    'assets/hero-about.svg',
    'assets/hero-contact.svg',
    'assets/floral.svg',
    'assets/lash-art.svg',
    'assets/sparkle.svg',
    'assets/decor-card-1.svg',
    'assets/decor-card-2.svg',
    'assets/icon-mobile.svg',
    'assets/icon-personal.svg',
    'assets/icon-quality.svg',
    'assets/icon-care.svg',
    'assets/icon-booking.svg',
    'assets/icon-extensions.svg',
    'assets/icon-refill.svg',
    'assets/icon-removal.svg',
    'assets/icon-beauty.svg',
    'assets/icon-phone.svg',
    'assets/icon-pin.svg',
    'assets/icon-clock.svg',
    'assets/icon-message.svg'
  ];
  // base path (so relative links resolve from any depth)
  const baseHref = (() => {
    const link = document.querySelector('link[rel="icon"]');
    if (!link) return '';
    const m = link.getAttribute('href').match(/^(.*)assets\//);
    return m ? m[1] : '';
  })();
  preload.forEach(src => {
    const i = new Image();
    i.src = baseHref + src;
  });
});
