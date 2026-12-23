/*
 * Justice Momoh Portfolio — Accessible Interactions
 * - Compact mobile menu toggle with Escape handling & focus restore
 * - Full-resolution artifact zoom <dialog> with keyboard focus trap, Escape close, & focus restore
 */

(function () {
  'use strict';

  const navToggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.getElementById('primary-nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      navLinks.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        navToggle.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('is-open');
        navToggle.focus();
      }
    });
  }

  const dialog = document.getElementById('artifact-zoom-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const dialogImg = dialog.querySelector('[data-dialog-img]');
    const dialogTitle = dialog.querySelector('[data-dialog-title]');
    const dialogRaw = dialog.querySelector('[data-dialog-raw]');
    const closeBtn = dialog.querySelector('[data-dialog-close]');
    let lastTrigger = null;

    function focusables() {
      return Array.from(
        dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
    }

    document.querySelectorAll('[data-zoom-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        lastTrigger = trigger;
        const src = trigger.getAttribute('data-zoom-src');
        const alt = trigger.getAttribute('data-zoom-alt') || 'Expanded product visual';
        const title = trigger.getAttribute('data-zoom-title') || alt;
        dialogImg.src = src;
        dialogImg.alt = alt;
        dialogTitle.textContent = title;
        if (dialogRaw) dialogRaw.href = src;
        dialog.showModal();
        if (closeBtn) closeBtn.focus();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
      lastTrigger = null;
    });
    dialog.addEventListener('click', (ev) => {
      const r = dialog.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) {
        dialog.close();
      }
    });
    dialog.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      if (ev.shiftKey && document.activeElement === items[0]) {
        ev.preventDefault();
        items[items.length - 1].focus();
      } else if (!ev.shiftKey && document.activeElement === items[items.length - 1]) {
        ev.preventDefault();
        items[0].focus();
      }
    });
  }
})();
