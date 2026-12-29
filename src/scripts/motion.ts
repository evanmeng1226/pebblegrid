import { GRID_LAYOUTS } from './data';

let initialized = false;
let rafId: number | null = null;
let morphTimer: number | null = null;

export function initMotion(): void {
  if (initialized) return;
  initialized = true;

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Custom Cursor
  if (isFinePointer) {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (dot && ring) {
      let mouseX = 0;
      let mouseY = 0;
      let ringX = 0;
      let ringY = 0;
      let activated = false;

      window.addEventListener(
        'mousemove',
        (e: MouseEvent) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          dot.style.left = `${mouseX}px`;
          dot.style.top = `${mouseY}px`;
          if (!activated) {
            ringX = mouseX;
            ringY = mouseY;
            document.body.classList.add('cursor-active');
            activated = true;
          }
        },
        { passive: true },
      );

      const animateRing = () => {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        rafId = requestAnimationFrame(animateRing);
      };
      rafId = requestAnimationFrame(animateRing);

      document.querySelectorAll<HTMLElement>('.hover-target, a, button').forEach((el) => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
      });

      document.querySelectorAll<HTMLElement>('.project-card').forEach((card) => {
        card.addEventListener('mouseenter', () => document.body.classList.add('cursor-card-hover'));
        card.addEventListener('mouseleave', () => document.body.classList.remove('cursor-card-hover'));
      });
    }
  }

  // 2. Hero Morphing Grid
  const pebbleCard = document.getElementById('heroPebbleCard') as HTMLElement | null;
  let currentLayout = 0;

  const applyGridLayout = (index: number) => {
    currentLayout = (index + GRID_LAYOUTS.length) % GRID_LAYOUTS.length;
    const layout = GRID_LAYOUTS[currentLayout];

    (Object.keys(layout) as Array<keyof typeof layout>).forEach((id) => {
      const cfg = layout[id];
      const rect = document.getElementById(id);
      if (rect) {
        rect.setAttribute('x', String(cfg.x));
        rect.setAttribute('y', String(cfg.y));
        rect.setAttribute('width', String(cfg.w));
        rect.setAttribute('height', String(cfg.h));
        rect.setAttribute('rx', String(cfg.rx));
        rect.setAttribute('fill', cfg.fill);
      }
      const accent = document.getElementById(`${id}-accent`) as SVGGElement | null;
      if (accent) {
        accent.style.transform = `translate(${cfg.x + cfg.w / 2}px, ${cfg.y + cfg.h / 2}px)`;
      }
    });
  };

  const startAutoMorph = () => {
    if (morphTimer !== null) window.clearInterval(morphTimer);
    morphTimer = window.setInterval(() => applyGridLayout(currentLayout + 1), 3800);
  };
  const stopAutoMorph = () => {
    if (morphTimer !== null) {
      window.clearInterval(morphTimer);
      morphTimer = null;
    }
  };

  applyGridLayout(0);
  startAutoMorph();

  if (pebbleCard) {
    pebbleCard.addEventListener('click', () => applyGridLayout(currentLayout + 1));

    if (isFinePointer) {
      pebbleCard.addEventListener('mouseenter', stopAutoMorph);
      pebbleCard.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = pebbleCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        pebbleCard.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(6px)`;
      });
      pebbleCard.addEventListener('mouseleave', () => {
        pebbleCard.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0px)';
        startAutoMorph();
      });
    }
  }

  // 3. Project Card Spotlight
  document.querySelectorAll<HTMLElement>('.project-card').forEach((card) => {
    card.addEventListener(
      'mousemove',
      (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        card.style.setProperty('--mouse-y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
      },
      { passive: true },
    );
  });

  // 4. Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll('.reveal-on-scroll').forEach((el) => revealObserver.observe(el));

  window.addEventListener('beforeunload', () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    stopAutoMorph();
  });
}
