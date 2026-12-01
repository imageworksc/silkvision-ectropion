/* ==========================================================================
   Menu behaviour — the Silk Vision navigation (css/menu.css)
   From silk vision/site/polished.html, written as ES2015 to match main.js;
   the behaviour is the same. Loaded with `defer`.
   ========================================================================== */

'use strict';

(() => {
  const wrap = document.getElementById('sv-header-wrap');
  if (!wrap) return;

  const triggers = [...wrap.querySelectorAll('[data-sv-trigger]')];
  const burger = document.getElementById('sv-burger');
  const nav = document.getElementById('sv-nav');
  const desktop = window.matchMedia('(min-width: 1024px)');
  let openTimer;
  let closeTimer;
  // From rest, a panel waits a moment before opening, so a pointer that is
  // only crossing the nav on its way to the buttons does not flash panels
  // open. Moving from one open panel to the next switches at once.
  const HOVER_OPEN = 120;
  // and a short grace period before closing, so a slightly off-target path
  // does not snap the panel shut mid-reach
  const HOVER_CLOSE = 140;

  const isOpen = (trigger) => trigger.classList.contains('sv-open');

  // byHover marks a panel the pointer opened, so a click on it keeps it
  // open instead of toggling it shut, and leaving it closes it again
  const setOpen = (trigger, open, byHover) => {
    trigger.classList.toggle('sv-open', open);
    trigger.svByHover = open && !!byHover;
    const btn = trigger.querySelector('.sv-nav-btn');
    if (btn) btn.setAttribute('aria-expanded', String(open));
  };

  // A panel drops from its own tab, so on a narrow desktop the wider ones
  // can run past the right edge of the window, and a closed panel still
  // takes up room, which gave the page a sideways scroll. Every panel is
  // measured and slid back in on load and whenever the window changes size.
  const keepInView = (panel) => {
    panel.style.marginLeft = '';
    if (!desktop.matches) return;
    const over = panel.getBoundingClientRect().right - (document.documentElement.clientWidth - 16);
    if (over > 0) panel.style.marginLeft = `${-Math.ceil(over)}px`;
  };
  const placePanels = () => wrap.querySelectorAll('.sv-panel').forEach(keepInView);
  let placing;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(placing);
    placing = requestAnimationFrame(placePanels);
  });
  placePanels();
  // the web fonts change the width of the tabs, so measure again once they land
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placePanels);

  const closeAll = (except) => {
    triggers.forEach((t) => { if (t !== except) setOpen(t, false); });
  };

  const setNav = (open) => {
    if (!nav || !burger) return;
    nav.classList.toggle('sv-nav-open', open);
    burger.setAttribute('aria-expanded', String(open));
    // the page behind the open menu does not scroll
    document.documentElement.classList.toggle('sv-lock', open);
    if (!open) closeAll(null);
  };

  triggers.forEach((trigger) => {
    const btn = trigger.querySelector('.sv-nav-btn');

    // hover is for a mouse only: on a touch screen the tap would fire both
    // the hover and the click, and the click would undo the hover
    trigger.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !desktop.matches) return;
      clearTimeout(closeTimer);
      clearTimeout(openTimer);
      if (isOpen(trigger)) return;
      const delay = triggers.some(isOpen) ? 0 : HOVER_OPEN;
      openTimer = setTimeout(() => {
        closeAll(trigger);
        setOpen(trigger, true, true);
      }, delay);
    });
    trigger.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse' || !desktop.matches) return;
      clearTimeout(openTimer);
      // a panel opened by click or keyboard stays until it is closed
      if (!trigger.svByHover) return;
      closeTimer = setTimeout(() => setOpen(trigger, false), HOVER_CLOSE);
    });

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      if (isOpen(trigger) && trigger.svByHover) {
        trigger.svByHover = false;
        return;
      }
      const open = !isOpen(trigger);
      closeAll(trigger);
      setOpen(trigger, open);
    });

    trigger.addEventListener('focusout', (e) => {
      if (!desktop.matches) return;
      if (!trigger.contains(e.relatedTarget)) setOpen(trigger, false);
    });
  });

  if (burger && nav) {
    burger.addEventListener('click', () => setNav(!nav.classList.contains('sv-nav-open')));
  }

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) {
      closeAll(null);
      setNav(false);
    }
  });

  // Escape closes the innermost thing that is open and hands focus back to
  // the control that opened it, so a keyboard user is never left on <body>
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const focus = document.activeElement;
    const open = triggers.find(isOpen);
    if (open) {
      closeAll(null);
      if (open.contains(focus)) open.querySelector('.sv-nav-btn').focus();
    } else if (nav && nav.classList.contains('sv-nav-open')) {
      setNav(false);
      if (nav.contains(focus)) burger.focus();
    }
  });

  desktop.addEventListener('change', () => {
    closeAll(null);
    if (desktop.matches) setNav(false);
  });
})();
