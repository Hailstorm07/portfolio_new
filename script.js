document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('js-anim');

    // ============ TYPEWRITER EFFECT ============
    const typewriterEl = document.getElementById('typewriter');
    if (typewriterEl) {
        const roles = [
            'Full-Stack Software Engineer',
            'Full-Stack Web Developer',
            'Frontend & Backend Builder',
            'Open-Source Contributor'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 400;
            }

            setTimeout(type, typeSpeed);
        }
        type();
    }

    // ============ MOBILE MENU TOGGLE ============
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ============ NAVBAR SCROLL EFFECT & ACTIVE LINK ============
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const backToTop = document.getElementById('backToTop');

    function handleScroll() {
        const scrollY = window.pageYOffset;

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollY > 30);
        }

        if (backToTop) {
            backToTop.classList.toggle('visible', scrollY > 400);
        }

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // ============ BACK TO TOP ============
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============ SCROLL REVEAL ANIMATIONS ============
    const revealElements = document.querySelectorAll('.reveal');

    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 120;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < windowHeight - revealPoint) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    window.addEventListener('load', checkReveal);
    checkReveal();

    // ============ SMOOTH SCROLL FOR INTERNAL LINKS ============
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || !href) return;

            const targetEl = document.querySelector(href);
            if (targetEl) {
                e.preventDefault();
                const offsetTop = targetEl.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });


});

/* ===== BOLD PREVIEW motion (Anime.js v4, MIT) — preview only, not pushed ===== */
document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll progress bar (works with or without Anime.js)
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.appendChild(bar);
  const onScrollBar = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScrollBar, { passive: true });
  onScrollBar();

  // Spotlight hover on cards (vanilla, KokonutUI-style idea recreated)
  document.querySelectorAll('.project-card,.project-featured,.skill-category,.highlight-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });

  if (reduced) return;

  // Magnetic buttons + 3D tilt (pointer devices only)
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
    const tilt = (el, max) => {
      if (!el) return;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    };
    tilt(document.querySelector('.code-window'), 9);
    document.querySelectorAll('.project-card').forEach(c => tilt(c, 5));
  }

  // Split hero name into letters for the stagger
  const nameEl = document.querySelector('.hero-name');
  if (nameEl && !nameEl.querySelector('.hero-letter')) {
    nameEl.setAttribute('aria-label', nameEl.textContent.trim());
    nameEl.innerHTML = [...nameEl.textContent].map(ch =>
      ch === ' ' ? '<span class="hero-letter">&nbsp;</span>' : `<span class="hero-letter" aria-hidden="true">${ch}</span>`
    ).join('');
  }

  // Count-up real stats once, when visible
  const stats = document.querySelectorAll('.stat h3');
  const countUp = el => {
    const target = parseFloat(el.textContent);
    if (isNaN(target)) return;
    const decimals = (el.textContent.split('.')[1] || '').length;
    const obj = { v: 0 };
    const render = () => { el.textContent = obj.v.toFixed(decimals); };
    if (window.anime && anime.animate) {
      anime.animate(obj, { v: target, duration: 1600, ease: 'outExpo', onUpdate: render, onComplete: render });
    } else { el.textContent = target.toFixed(decimals); }
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); } });
  }, { threshold: .5 });
  stats.forEach(s => io.observe(s));

  // Anime.js entrance timeline (graceful no-op if CDN fails — content stays visible)
  if (window.anime && anime.animate && anime.stagger) {
    const { animate, stagger } = anime;
    animate('.hero-letter', {
      y: [{ to: '-0.55em', ease: 'outExpo', duration: 550 }, { to: 0, ease: 'outBounce', duration: 850 }],
      rotate: { from: '-8deg' }, opacity: [0, 1],
      delay: stagger(55), ease: 'outExpo'
    });
    animate('.hero-greeting,.hero-title,.hero-location,.hero-desc', {
      y: [36, 0], opacity: [0, 1], duration: 950, delay: stagger(130, { start: 250 }), ease: 'outExpo'
    });
    animate('.hero-badges > span,.hero-cta .btn,.hero-socials .social-icon', {
      scale: [0.6, 1], y: [24, 0], opacity: [0, 1],
      duration: 800, delay: stagger(90, { start: 650 }), ease: 'outBack'
    });
    animate('.code-window', {
      x: [90, 0], rotate: [4, 0], opacity: [0, 1], duration: 1200, delay: 450, ease: 'outExpo'
    });
    animate('.gradient-blob', {
      scale: [1, 1.25], x: [0, 70], y: [0, 50],
      duration: 7000, alternate: true, loop: true, ease: 'inOutSine'
    });
    // Skill tags wave in when the skills section appears
    const skills = document.querySelector('#skills');
    if (skills) {
      const sio = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          animate('.skill-tag', {
            scale: [0, 1], rotate: { from: '-10deg' }, opacity: [0, 1],
            duration: 650, delay: stagger(45, { from: 'center' }), ease: 'outBack'
          });
          sio.disconnect();
        }
      }, { threshold: .25 });
      sio.observe(skills);
    }
  }
});
