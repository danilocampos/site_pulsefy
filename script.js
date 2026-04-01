(() => {
  'use strict';

  /* ═══ SCROLL ANIMATIONS ═══ */
  const animatedEls = document.querySelectorAll('[data-animate]');
  if (animatedEls.length) {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    animatedEls.forEach((el) => obs.observe(el));
  }

  /* ═══ NAVBAR SCROLL ═══ */
  const navbar = document.getElementById('navbar');
  function handleScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ═══ MOBILE MENU ═══ */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ═══ CAROUSEL ═══ */
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');

  if (track && prevBtn && nextBtn) {
    let pos = 0;

    function cardStep() {
      const card = track.querySelector('.carousel-card');
      if (!card) return 296;
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 16;
      return Math.round(card.getBoundingClientRect().width + gap);
    }

    function getMaxScroll() {
      return Math.max(0, track.scrollWidth - track.parentElement.offsetWidth);
    }

    function updateCarousel() {
      track.style.transform = `translateX(-${pos}px)`;
    }

    nextBtn.addEventListener('click', () => {
      pos = Math.min(pos + cardStep(), getMaxScroll());
      updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
      pos = Math.max(pos - cardStep(), 0);
      updateCarousel();
    });

    let startX = 0;
    let isDragging = false;

    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });

    track.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const diff = startX - e.touches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          pos = Math.min(pos + cardStep(), getMaxScroll());
        } else {
          pos = Math.max(pos - cardStep(), 0);
        }
        updateCarousel();
        isDragging = false;
      }
    }, { passive: true });

    track.addEventListener('touchend', () => { isDragging = false; }, { passive: true });
  }

  /* ═══ FEATURE TABS + SMS CHAT LOOP (Captar) + FLUXO NUTRIR ═══ */
  let stopFeatSmsAnim = null;
  let stopFeatNutrirAnim = null;

  function initFeatSmsLoop() {
    const chat = document.getElementById('featSmsChat');
    if (!chat) return () => {};

    const typingRow = chat.querySelector('[data-sms-typing]');
    const msgRows = [...chat.querySelectorAll('[data-sms-msg]')];
    if (!msgRows.length) return () => {};

    chat.classList.add('feat-sms-chat--animated');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      msgRows.forEach((r) => r.classList.add('is-visible'));
      if (typingRow) typingRow.classList.add('is-hidden');
      return () => {
        chat.classList.remove('feat-sms-chat--animated');
        msgRows.forEach((r) => r.classList.remove('is-visible'));
        if (typingRow) typingRow.classList.remove('is-hidden');
      };
    }

    const timers = [];
    const clearTimers = () => {
      while (timers.length) clearTimeout(timers.pop());
    };

    function runCycle() {
      clearTimers();
      msgRows.forEach((r) => r.classList.remove('is-visible'));
      if (typingRow) typingRow.classList.remove('is-hidden');

      timers.push(setTimeout(() => {
        if (typingRow) typingRow.classList.add('is-hidden');
        msgRows[0].classList.add('is-visible');
      }, 850));

      timers.push(setTimeout(() => msgRows[1].classList.add('is-visible'), 1750));
      timers.push(setTimeout(() => msgRows[2].classList.add('is-visible'), 2650));

      timers.push(setTimeout(() => {
        msgRows.forEach((r) => r.classList.remove('is-visible'));
        if (typingRow) typingRow.classList.remove('is-hidden');
        timers.push(setTimeout(runCycle, 550));
      }, 5600));
    }

    runCycle();

    return () => {
      clearTimers();
      chat.classList.remove('feat-sms-chat--animated');
      msgRows.forEach((r) => r.classList.remove('is-visible'));
      if (typingRow) typingRow.classList.remove('is-hidden');
    };
  }

  function initFeatNutrirFlow() {
    const root = document.getElementById('featNutrirFlow');
    if (!root) return () => {};
    const flow = root.querySelector('.feat-flow');
    const steps = [...root.querySelectorAll('[data-flow-step]')];
    const chatBlock = root.querySelector('[data-nutrir-msg]');
    if (!flow || !steps.length) return () => {};

    flow.classList.add('feat-flow--animated');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      steps.forEach((s) => s.classList.add('is-visible'));
      if (chatBlock) chatBlock.classList.add('is-visible');
      return () => {
        flow.classList.remove('feat-flow--animated');
        steps.forEach((s) => s.classList.remove('is-visible'));
        if (chatBlock) chatBlock.classList.remove('is-visible');
      };
    }

    root.classList.add('feat-flow-canvas--running');

    const timers = [];
    const clearTimers = () => {
      while (timers.length) clearTimeout(timers.pop());
    };

    const stepMs = 420;
    const pauseEnd = 4200;

    function runCycle() {
      clearTimers();
      steps.forEach((s) => s.classList.remove('is-visible'));
      if (chatBlock) chatBlock.classList.remove('is-visible');

      let t = 200;
      steps.forEach((step) => {
        timers.push(setTimeout(() => step.classList.add('is-visible'), t));
        t += stepMs;
      });
      timers.push(setTimeout(() => {
        if (chatBlock) chatBlock.classList.add('is-visible');
      }, t + 200));
      timers.push(setTimeout(runCycle, t + pauseEnd));
    }

    runCycle();

    return () => {
      clearTimers();
      flow.classList.remove('feat-flow--animated');
      root.classList.remove('feat-flow-canvas--running');
      steps.forEach((s) => s.classList.remove('is-visible'));
      if (chatBlock) chatBlock.classList.remove('is-visible');
    };
  }

  const featTabs = document.querySelectorAll('.feat-tab');
  const featPanels = document.querySelectorAll('.feat-panel');
  if (featTabs.length) {
    featTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        if (stopFeatSmsAnim) {
          stopFeatSmsAnim();
          stopFeatSmsAnim = null;
        }
        if (stopFeatNutrirAnim) {
          stopFeatNutrirAnim();
          stopFeatNutrirAnim = null;
        }
        featTabs.forEach((t) => t.classList.remove('active'));
        featPanels.forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        const panel = document.getElementById('feat-' + tab.dataset.feat);
        if (panel) panel.classList.add('active');
        if (tab.dataset.feat === 'captar') stopFeatSmsAnim = initFeatSmsLoop();
        if (tab.dataset.feat === 'nutrir') stopFeatNutrirAnim = initFeatNutrirFlow();
      });
    });
  }

  if (document.getElementById('feat-captar')?.classList.contains('active')) {
    stopFeatSmsAnim = initFeatSmsLoop();
  } else if (document.getElementById('feat-nutrir')?.classList.contains('active')) {
    stopFeatNutrirAnim = initFeatNutrirFlow();
  }

  /* ═══ PRICING — assinatura por usuário ═══ */
  (function initPricingUsers() {
    const range = document.getElementById('pricingUsersRange');
    if (!range) return;
    const perUser = Number(range.dataset.pricePerUser) || 350;
    const min = Number(range.min) || 2;
    const max = Number(range.max) || 30;
    const display = document.getElementById('pricingUsersDisplay');
    const totalEl = document.getElementById('pricingSubscriptionTotal');
    const dec = document.getElementById('pricingUsersDec');
    const inc = document.getElementById('pricingUsersInc');
    const fmt = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
    function sync() {
      let v = parseInt(range.value, 10);
      if (Number.isNaN(v)) v = min;
      v = Math.min(max, Math.max(min, v));
      range.value = String(v);
      range.setAttribute('aria-valuenow', String(v));
      if (display) display.textContent = String(v);
      if (totalEl) totalEl.textContent = fmt(v * perUser);
    }
    range.addEventListener('input', sync);
    range.addEventListener('change', sync);
    dec?.addEventListener('click', () => {
      range.value = String(Math.max(min, parseInt(range.value, 10) - 1));
      sync();
    });
    inc?.addEventListener('click', () => {
      range.value = String(Math.min(max, parseInt(range.value, 10) + 1));
      sync();
    });
    sync();
  })();

  /* ═══ FAQ ACCORDION (Framer-style) ═══ */
  document.querySelectorAll('.faq-item__q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const panel = item.querySelector('.faq-item__a');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((o) => {
        o.classList.remove('open');
        const b = o.querySelector('.faq-item__q');
        const p = o.querySelector('.faq-item__a');
        if (b) b.setAttribute('aria-expanded', 'false');
        if (p) p.setAttribute('aria-hidden', 'true');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        if (panel) panel.setAttribute('aria-hidden', 'false');
      }
    });
  });

  /* ═══ MODAL ═══ */
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');

  function openModal(e) { if (e) e.preventDefault(); modalOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeModal() { modalOverlay.classList.remove('open'); document.body.style.overflow = ''; }

  document.querySelectorAll('[data-modal="open"]').forEach((t) => t.addEventListener('click', openModal));
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal(); });

  /* ═══ FORM ═══ */
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.textContent = 'Enviado!';
    btn.disabled = true;
    btn.style.opacity = '0.7';
    setTimeout(() => {
      contactForm.reset();
      btn.textContent = 'Solicitar Contato';
      btn.disabled = false;
      btn.style.opacity = '';
      closeModal();
    }, 2000);
  });

  /* ═══ DASHBOARD BAR ANIMATION ═══ */
  const dashBars = document.querySelectorAll('.dash__bar[data-h]');
  if (dashBars.length) {
    dashBars.forEach((bar) => { bar.style.height = '0'; });
    const dashObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          dashBars.forEach((bar, i) => {
            setTimeout(() => { bar.style.height = bar.dataset.h + '%'; }, i * 40);
          });
          dashObs.unobserve(e.target);
        }
      }),
      { threshold: 0.2 }
    );
    const dashEl = document.querySelector('.hero__dashboard');
    if (dashEl) dashObs.observe(dashEl);
  }

  /* ═══ SMOOTH SCROLL ═══ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || this.hasAttribute('data-modal')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = navbar.offsetHeight + 16;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });
})();
