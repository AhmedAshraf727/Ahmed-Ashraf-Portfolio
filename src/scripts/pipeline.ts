/** Plays the PACIP diagram as the visitor scrolls. Loaded only when it is near. */
const scene = document.querySelector<HTMLElement>('[data-pipeline]');

if (scene && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const near = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
    gsap.registerPlugin(ScrollTrigger);
    build(gsap, scene);
  }, { rootMargin: '900px 0px' });
  scene.classList.add('live');
  near.observe(scene);
}

function build(gsap: typeof import('gsap').gsap, scene: HTMLElement) {
  const $ = gsap.utils.selector(scene);
  const steps = $('[data-step]') as HTMLElement[];
  const fill = $('[data-fill]')[0];
  let active = -1;

  const tl = gsap.timeline({
    defaults: { ease: 'power2.out' },
    scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
    onUpdate() {
      const now = Math.min(3, Math.floor(tl.progress() * 4));
      if (now !== active) steps.forEach((s, i) => s.classList.toggle('on', i === (active = now)));
    },
  });

  // Everything starts hidden; each stage below brings its own part in.
  const pop = { transformOrigin: '50% 50%' };
  gsap.set($('[data-row], [data-dish]'), { opacity: 0.12 });
  gsap.set($('[data-mark]'), { scale: 0, ...pop });
  gsap.set($('[data-links] path'), { strokeDashoffset: 1.01 });
  gsap.set($('[data-held], [data-card], [data-price]'), { opacity: 0 });
  gsap.set($('[data-card]'), { y: 36 });
  gsap.set($('[data-price]'), { x: -14 });
  gsap.set($('[data-scan]'), { opacity: 1 });

  // Capture: a reader passes down each menu and the rows appear behind it.
  tl.to($('[data-scan]'), { y: 190, duration: 0.8, ease: 'none', stagger: 0.06 }, 0)
    .to($('[data-row]'), { opacity: 1, duration: 0.25, stagger: 0.06 }, 0.05)
    .to($('[data-dish]'), { opacity: 1, duration: 0.25, stagger: 0.18 }, 0.12)
    .to($('[data-scan]'), { opacity: 0, duration: 0.08 }, 0.9)
    // Validate: every row is ticked, except one that is held back.
    .to($('[data-mark]'), { scale: 1, duration: 0.3, stagger: 0.05, ease: 'back.out(2)' }, 1.02)
    .to($('[data-held]'), { opacity: 1, duration: 0.25 }, 1.55)
    // Match: the same dish, written three ways, is joined.
    .to($('[data-links] path'), { strokeDashoffset: 0, duration: 0.6, stagger: 0.08, ease: 'power1.inOut' }, 2.02)
    .to($('[data-row]'), { opacity: 0.35, duration: 0.4 }, 2.02)
    // Publish: one comparison, made only of verified prices.
    .to($('[data-card]'), { opacity: 1, y: 0, duration: 0.35 }, 2.95)
    .to($('[data-price]'), { opacity: 1, x: 0, duration: 0.2, stagger: 0.1 }, 3.2)
    .to({}, { duration: 0.4 }, 3.6);
  gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom bottom', scrub: true } });
}

export {};
