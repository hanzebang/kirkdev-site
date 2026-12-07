/**
 * Apple Fluid Interface Engine (WWDC 2018 translated for the Web)
 * Zero-dependency, display-synced (rAF) interruptible springs,
 * momentum projection, rubber-banding, and tactile micro-interactions.
 */

export interface SpringConfig {
  /** 1.0 = critically damped (no overshoot), ~0.8 = slight momentum bounce */
  dampingRatio?: number;
  /** Approximate response time in seconds (e.g. 0.3 - 0.4) */
  response?: number;
}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const hasFinePointer = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * Apple WWDC 2018 exponential-decay momentum projection.
 * decelerationRate: 0.998 (normal scroll) or 0.99 (snappier)
 */
export function project(initialVelocityPxPerSec: number, decelerationRate = 0.998): number {
  return ((initialVelocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

/**
 * Progressive boundary resistance (rubber-banding).
 */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  if (dimension <= 0) return 0;
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

/**
 * Interruptible 1D spring parameterized by Apple's (dampingRatio, response).
 * Always animates from the live presentation value and carries velocity through re-targets.
 */
export class SpringValue {
  value: number;
  target: number;
  velocity = 0;

  private stiffness: number;
  private damping: number;
  private rafId: number | null = null;
  private lastTime = 0;
  private onUpdate: (v: number) => void;
  private precision = 0.05;

  constructor(
    initial: number,
    onUpdate: (v: number) => void,
    { dampingRatio = 1.0, response = 0.35 }: SpringConfig = {},
  ) {
    this.value = initial;
    this.target = initial;
    this.onUpdate = onUpdate;
    const omega = (2 * Math.PI) / Math.max(0.05, response);
    this.stiffness = omega * omega;
    this.damping = 2 * dampingRatio * omega;
  }

  setImmediate(val: number): void {
    this.stop();
    this.value = val;
    this.target = val;
    this.velocity = 0;
    this.onUpdate(val);
  }

  setTarget(nextTarget: number, initialVelocity?: number): void {
    this.target = nextTarget;
    if (typeof initialVelocity === 'number') {
      this.velocity = initialVelocity;
    }

    if (prefersReducedMotion()) {
      this.setImmediate(nextTarget);
      return;
    }

    if (this.rafId === null) {
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this.tick);
    }
  }

  stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick = (now: number): void => {
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;

    // Sub-step integration for numerical stability at any refresh rate (60/120Hz)
    const steps = dt > 0.016 ? 2 : 1;
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const displacement = this.value - this.target;
      const force = -this.stiffness * displacement - this.damping * this.velocity;
      this.velocity += force * h;
      this.value += this.velocity * h;
    }

    this.onUpdate(this.value);

    const settled =
      Math.abs(this.value - this.target) < this.precision &&
      Math.abs(this.velocity) < this.precision;

    if (settled) {
      this.value = this.target;
      this.velocity = 0;
      this.onUpdate(this.value);
      this.rafId = null;
      return;
    }

    this.rafId = requestAnimationFrame(this.tick);
  };
}

/**
 * Floating translucent header: materializes smoothly on scroll.
 */
function initGlassHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-glass-header]');
  if (!header) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const scrolled = window.scrollY > 10;
    if (header.dataset.scrolled !== String(scrolled)) {
      header.dataset.scrolled = String(scrolled);
    }
  };

  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
}

/**
 * Interruptible spring-driven sliding pill behind desktop nav items.
 */
function initNavPill(): void {
  const nav = document.querySelector<HTMLElement>('[data-spring-nav]');
  const pill = nav?.querySelector<HTMLElement>('[data-nav-pill]');
  if (!nav || !pill) return;

  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[data-nav-item]'));
  if (links.length === 0) return;

  const activeLink = links.find((el) => el.dataset.active === 'true') ?? null;

  let currentX = 0;
  let currentW = 0;
  let visible = false;

  const render = () => {
    pill.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
    pill.style.width = `${Math.max(0, currentW).toFixed(2)}px`;
  };

  const springX = new SpringValue(0, (v) => {
    currentX = v;
    render();
  }, { dampingRatio: 1.0, response: 0.3 });

  const springW = new SpringValue(0, (v) => {
    currentW = v;
    render();
  }, { dampingRatio: 1.0, response: 0.3 });

  const measure = (target: HTMLElement) => {
    const navRect = nav.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    return {
      x: rect.left - navRect.left,
      w: rect.width,
    };
  };

  const moveTo = (target: HTMLElement, immediate = false) => {
    const { x, w } = measure(target);
    if (!visible || immediate) {
      visible = true;
      springX.setImmediate(x);
      springW.setImmediate(w);
      pill.style.opacity = '1';
      return;
    }
    springX.setTarget(x);
    springW.setTarget(w);
    pill.style.opacity = '1';
  };

  const hide = () => {
    visible = false;
    pill.style.opacity = '0';
  };

  if (activeLink) {
    moveTo(activeLink, true);
  }

  links.forEach((link) => {
    link.addEventListener('pointerenter', () => moveTo(link));
    link.addEventListener('focus', () => moveTo(link));
  });

  nav.addEventListener('pointerleave', () => {
    if (activeLink) {
      moveTo(activeLink);
    } else {
      hide();
    }
  });

  nav.addEventListener('focusout', (e) => {
    const next = e.relatedTarget as Node | null;
    if (next && nav.contains(next)) return;
    if (activeLink) {
      moveTo(activeLink);
    } else {
      hide();
    }
  });

  window.addEventListener(
    'resize',
    () => {
      if (activeLink && nav.offsetParent !== null) {
        moveTo(activeLink, true);
      }
    },
    { passive: true },
  );
}

/**
 * Materializing mobile menu with swipe-up dismiss, rubber-banding,
 * momentum projection, Escape & outside-click handling.
 */
function initMobileMenu(): void {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const sheet = menu?.querySelector<HTMLElement>('nav');
  if (!btn || !menu || !sheet) return;

  let isOpen = false;
  let dragging = false;
  let startY = 0;
  let currentDragY = 0;
  let history: Array<{ y: number; t: number }> = [];

  const dragSpring = new SpringValue(0, (v) => {
    sheet.style.transform = v === 0 ? '' : `translate3d(0, ${v.toFixed(2)}px, 0)`;
  }, { dampingRatio: 0.85, response: 0.3 });

  const setOpen = (next: boolean) => {
    isOpen = next;
    menu.dataset.open = String(next);
    menu.setAttribute('aria-hidden', String(!next));
    btn.setAttribute('aria-expanded', String(next));
    if (!next) {
      dragSpring.setImmediate(0);
    }
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!isOpen);
  });

  document.addEventListener('click', (e) => {
    if (!isOpen) return;
    const target = e.target as Node;
    if (!menu.contains(target) && !btn.contains(target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      setOpen(false);
      btn.focus();
    }
  });

  // Direct manipulation: swipe up to dismiss, rubber-band if pulled down
  sheet.addEventListener('pointerdown', (e) => {
    if (!isOpen || e.pointerType === 'mouse') return;
    dragging = true;
    startY = e.clientY;
    currentDragY = 0;
    history = [{ y: e.clientY, t: performance.now() }];
    dragSpring.stop();
  });

  sheet.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const rawDelta = e.clientY - startY;
    const now = performance.now();
    history.push({ y: e.clientY, t: now });
    if (history.length > 5) history.shift();

    // Rubber-band downward pulls; 1:1 tracking upward toward dismiss
    currentDragY = rawDelta > 0 ? rubberband(rawDelta, 120, 0.45) : rawDelta;
    sheet.style.transform = `translate3d(0, ${currentDragY.toFixed(2)}px, 0)`;
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;

    let velocity = 0;
    if (history.length >= 2) {
      const first = history[0];
      const last = history[history.length - 1];
      const dt = (last.t - first.t) / 1000;
      if (dt > 0.001) {
        velocity = (last.y - first.y) / dt;
      }
    }

    const projected = currentDragY + project(velocity, 0.99);
    if (projected < -56) {
      setOpen(false);
    } else {
      dragSpring.value = currentDragY;
      dragSpring.setTarget(0, velocity);
    }
  };

  sheet.addEventListener('pointerup', endDrag);
  sheet.addEventListener('pointercancel', endDrag);
}

/**
 * Bento Card specular spotlight & spring-damped micro-interactions.
 */
function initBentoInteractions(): void {
  if (!hasFinePointer() || prefersReducedMotion()) return;

  // 1. Specular light sheen on Bento cards
  const cards = document.querySelectorAll<HTMLElement>('.bento-spotlight');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
      card.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
      card.style.setProperty('--spot-opacity', '1');
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--spot-opacity', '0');
    });
  });

  // 2. Screenshot floating toolbar subtle directional hint (§8)
  const floatTargets = document.querySelectorAll<HTMLElement>('[data-spring-parallax]');
  floatTargets.forEach((el) => {
    const container = el.closest<HTMLElement>('article');
    if (!container) return;

    let tx = 0;
    let ty = 0;
    const render = () => {
      el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    };

    const sx = new SpringValue(0, (v) => {
      tx = v;
      render();
    }, { dampingRatio: 1.0, response: 0.36 });

    const sy = new SpringValue(0, (v) => {
      ty = v;
      render();
    }, { dampingRatio: 1.0, response: 0.36 });

    container.addEventListener('pointermove', (e) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      sx.setTarget(nx * 8);
      sy.setTarget(ny * 6);
    });

    container.addEventListener('pointerleave', () => {
      sx.setTarget(0);
      sy.setTarget(0);
    });
  });

  // 3. Hotkey 3D keycaps: ripple-press on card hover/pointer-down for tactile delight
  const keycaps = document.querySelectorAll<HTMLElement>('[data-keycap]');
  keycaps.forEach((cap) => {
    cap.addEventListener('pointerdown', () => cap.classList.add('is-pressed'));
    const release = () => cap.classList.remove('is-pressed');
    cap.addEventListener('pointerup', release);
    cap.addEventListener('pointerleave', release);
    cap.addEventListener('pointercancel', release);
  });
}

export function initFluidUI(): void {
  initGlassHeader();
  initNavPill();
  initMobileMenu();
  initBentoInteractions();
}

// Auto-initialize once DOM is ready
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFluidUI, { once: true });
  } else {
    initFluidUI();
  }
}
