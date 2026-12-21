/**
 * TermijnPartner.nl – Main JavaScript
 * Handles: mobile menu, FAQ accordion, smooth scroll, scroll reveal
 */

(function () {
  'use strict';

  /* ==========================================
     DOM Ready
     ========================================== */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initHeader();
    initMobileMenu();
    initSmoothScroll();
    initScrollReveal();
    initBranchesCarousel();
    initFAQ();
    initContactForm();
  }

  /* ==========================================
     Sticky Header Shadow
     ========================================== */
  function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('header-scrolled', window.scrollY > 20);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

/* ==========================================
   Mobile Menu
   ========================================== */
   function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (!hamburger || !mobileMenu) return;

    // Zorg ervoor dat menu altijd dicht begint
    mobileMenu.classList.remove('open');
    mobileMenu.classList.add('hidden');

    function openMenu() {
        mobileMenu.classList.remove('hidden');

        setTimeout(() => {
            mobileMenu.classList.add('open');
        }, 10);

        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');

        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        mobileMenu.classList.remove('open');

        setTimeout(() => {
            mobileMenu.classList.add('hidden');
        }, 300);

        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');

        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', () => {
            closeMenu();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            closeMenu();
        }
    });
}

  /* ==========================================
     Smooth Scroll for anchor links
     ========================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        const headerHeight = document.getElementById('header')?.offsetHeight || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ==========================================
     Scroll Reveal (fade-in on scroll)
     ========================================== */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* ==========================================
     Branches Carousel
     ========================================== */
  function initBranchesCarousel() {
    const track = document.getElementById('branches-carousel-track');
    const dotsContainer = document.getElementById('branches-dots');
    const prevBtn = document.getElementById('branches-prev');
    const nextBtn = document.getElementById('branches-next');

    if (!track) return;

    const branches = [
      {
        name: 'Dakkapellen',
        image: 'branch-bouw.webp',
        alt: 'Dakkapel installatie',
        benefits: ['Minder onnodige inmetingen', 'Aankoopbedrag vooraf', 'Meer akkoord op offertes'],
      },
      {
        name: 'Aanbouw & uitbouw',
        image: 'project-aanbouw.webp',
        alt: 'Moderne aanbouw met houten gevel en glazen pui aan een woning',
        benefits: ['Grote bedragen overzichtelijk', 'Aankoopbedrag vooraf', 'Vooraf weten of de klant het kan betalen'],
      },
      {
        name: "Overkappingen & veranda's",
        image: 'branch-veranda.webp',
        alt: 'Glazen veranda met schuifwanden',
        benefits: ['Premium projecten toegankelijk', 'Seizoensgebonden verkoop boost', 'Meer volledige tuinprojecten'],
      },
      {
        name: 'Kozijnen',
        image: 'branch-kozijnen.png',
        alt: 'Nieuw kozijn in woning',
        benefits: ['Complete woningrenovaties', 'Minder afgewezen offertes', 'Hogere orderwaarde per klant'],
      },
      {
        name: 'Vloeren',
        image: 'branch-vloeren.webp',
        alt: 'Nieuwe vloer in woonkamer',
        benefits: ['Complete woning vloeren', 'Lagere drempel per m²', 'Meer volledige projecten'],
      },
      {
        name: 'Tuinhuizen & serres',
        image: 'branch-tuinhuis.png',
        alt: 'Tuinhuis in de tuin',
        benefits: ['Premium tuinprojecten', 'Combinatie met veranda', 'Meer complete buitenverbouwingen'],
      },
      {
        name: 'Keukens',
        image: 'branch-keukens.png',
        alt: 'Moderne keuken',
        benefits: ['Snellere ja-beslissingen', 'Hogere upsell naar premium', 'Meer showroomconversie'],
      },
      {
        name: 'Badkamers',
        image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80&auto=format',
        alt: 'Badkamer renovatie',
        benefits: ['Droombadkamer wordt bereikbaar', 'Minder prijsbezwaren', 'Meer akkoord op offertes'],
      },
      {
        name: 'Warmtepompen',
        image: 'branch-warmtepomp.webp',
        alt: 'Warmtepomp en cv-installatie',
        benefits: ['Energiebesparing toegankelijk', 'Combinatie met isolatie', 'Meer complete energieprojecten'],
      },
      {
        name: 'Zonnepanelen',
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80&auto=format',
        alt: 'Zonnepanelen installatie',
        benefits: ['Investering spreiden', 'Snellere ROI-beslissing', 'Meer installaties per maand'],
      },
      {
        name: 'Thuisbatterijen',
        image: 'branch-thuisbatterij.png',
        alt: 'Thuisbatterij systeem',
        benefits: ['Combineer met zonnepanelen', 'Hogere projectwaarde', 'Snellere investeringsbeslissing'],
      },
      {
        name: "Airco's",
        image: 'branch-airco.png',
        alt: 'Airconditioning unit aan de muur',
        benefits: ['Seizoenspieken benutten', 'Meerdere units per klant', 'Snelle beslissing in warme periodes'],
      },
      {
        name: "Auto's",
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80&auto=format',
        alt: 'Autodealer showroom',
        benefits: ['Occasions en nieuwe modellen', 'Concurrentievoordeel', 'Snellere dealclosing'],
      },
      {
        name: 'Tanden facings / bleken',
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80&auto=format',
        alt: 'Tandartspraktijk',
        benefits: ['Implantaten en cosmetiek', 'Patiënten zeggen vaker ja', 'Behandelingen direct starten'],
      },
      {
        name: 'Haartransplantaties',
        image: 'branch-haartransplantaties.png',
        alt: 'Haartransplantatie behandeling',
        benefits: ['Behandeling toegankelijker', 'Minder uitstelgedrag', 'Meer ingeplande trajecten'],
      },
      {
        name: 'Scootmobielen',
        image: 'branch-scootmobiel.png',
        alt: 'Scootmobiel',
        benefits: ['Mobiliteit direct geregeld', 'Minder drempel voor ouderen', 'Snellere aankoopbeslissing'],
      }
    ];

    let currentIndex = 0;
    let slidesPerView = getSlidesPerView();

    function getSlidesPerView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function getMaxIndex() {
      return Math.max(0, branches.length - slidesPerView);
    }

    function renderSlides() {
      track.innerHTML = branches
        .map(
          (b) => `
        <div class="branch-slide" role="listitem">
          <article class="branch-card industry-card card bg-white/5 border border-white/10 rounded-2xl overflow-hidden h-full">
            <div class="h-44 overflow-hidden">
              ${b.image
                ? `<img src="${b.image}" alt="${b.alt}" class="industry-img w-full h-full object-cover" loading="lazy">`
                : `<div class="branch-photo-placeholder h-full flex items-center justify-center"><span class="font-display text-lg text-brand-gold/70">${b.name}</span></div>`
              }
            </div>
            <div class="p-5 sm:p-6">
              <h3 class="font-extrabold text-white text-lg">${b.name}</h3>
              <ul class="mt-4 space-y-2">
                ${b.benefits.map((benefit) => `<li class="flex items-start gap-2 text-sm text-white/60"><svg class="w-4 h-4 text-brand-gold mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>${benefit}</li>`).join('')}
              </ul>
            </div>
          </article>
        </div>`
        )
        .join('');
    }

    function renderDots() {
      if (!dotsContainer) return;
      const dotCount = getMaxIndex() + 1;
      dotsContainer.innerHTML = '';

      for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
        dot.setAttribute('aria-label', `Ga naar slide ${i + 1}`);
        dot.setAttribute('role', 'tab');
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    }

    function updateCarousel() {
      const offset = (currentIndex * 100) / slidesPerView;
      track.style.transform = `translateX(-${offset}%)`;

      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex >= getMaxIndex();

      dotsContainer?.querySelectorAll('.carousel-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function goTo(index) {
      currentIndex = Math.max(0, Math.min(index, getMaxIndex()));
      updateCarousel();
    }

    function next() {
      goTo(currentIndex + 1);
    }

    function prev() {
      goTo(currentIndex - 1);
    }

    renderSlides();
    renderDots();
    updateCarousel();

    prevBtn?.addEventListener('click', prev);
    nextBtn?.addEventListener('click', next);

    window.addEventListener('resize', () => {
      const newSlidesPerView = getSlidesPerView();
      if (newSlidesPerView !== slidesPerView) {
        slidesPerView = newSlidesPerView;
        currentIndex = Math.min(currentIndex, getMaxIndex());
        renderDots();
        updateCarousel();
      }
    });

    // Touch swipe support
    let touchStartX = 0;
    track.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    track.addEventListener(
      'touchend',
      (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          diff > 0 ? next() : prev();
        }
      },
      { passive: true }
    );
  }

  /* ==========================================
     FAQ Accordion
     ========================================== */
  function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach((item) => {
      const question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items
        faqItems.forEach((other) => {
          if (other !== item) {
            other.classList.remove('active');
            other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('active', !isActive);
        question.setAttribute('aria-expanded', !isActive ? 'true' : 'false');
      });
    });
  }

  /* ==========================================
     Contact Form (client-side validation + demo)
     ========================================== */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');

    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Simulate successful submission (static site – no backend)
      form.classList.add('hidden');
      if (successMsg) {
        successMsg.classList.remove('hidden');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
})();

/* Keuzemenu Branches (desktop): klik opent/sluit, Escape en klik buiten sluiten */
(function () {
  var dd = document.querySelector('.nav-dd');
  if (!dd) return;
  var btn = dd.querySelector('.nav-dd-btn');
  function set(open) { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  btn.addEventListener('click', function (e) { e.stopPropagation(); set(!dd.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
})();

/* Aanwijzing "klik zelf" op embedded configurators: verdwijnt bij eerste klik in de iframe of na 12 s in beeld */
(function () {
  var taps = document.querySelectorAll('.cfg-tap');
  if (!taps.length) return;
  taps.forEach(function (tap) {
    var box = tap.parentNode;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    var done = false;
    function hide() { if (done) return; done = true; tap.classList.add('gone'); setTimeout(function () { tap.style.display = 'none'; }, 600); }
    window.addEventListener('message', function (e) {
      if (e.origin !== 'https://configurator.termijnpartner.nl' || !e.data || e.data.type !== 'dakkapel:engage') return;
      var f = box.querySelector('iframe');
      if (f && e.source === f.contentWindow) hide();
    });
    window.addEventListener('blur', function () {
      setTimeout(function () { var a = document.activeElement; if (a && a.tagName === 'IFRAME' && box.contains(a)) hide(); }, 0);
    });
    if ('IntersectionObserver' in window) {
      var t = null;
      new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { if (!t && !done) t = setTimeout(hide, 12000); }
      }, { threshold: 0.4 }).observe(box);
    }
  });
})();
