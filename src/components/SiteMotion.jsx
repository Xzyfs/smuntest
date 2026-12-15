import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * SiteMotion
 * ----------
 * A single, headless component that adds a cohesive motion language
 * across every page without editing each page individually.
 *
 *  - Scroll reveal: every direct child of a `.container` inside <main>
 *    fades / slides in as it enters the viewport, staggered within its
 *    group. Elements can also opt in explicitly with `data-reveal`.
 *  - Parallax: hero background layers drift subtly as you scroll. Targets
 *    are `.hero__background` and anything marked `data-parallax`. They are
 *    scaled up slightly so the drift never reveals an edge.
 *
 * Both effects respect `prefers-reduced-motion` and only run in the browser.
 * Re-runs on every route change so newly mounted page content is included.
 */

const REVEAL_SELECTOR = 'main .container > *, [data-reveal]';
const PARALLAX_SELECTOR = '.hero__background, [data-parallax]';

const SiteMotion = () => {
    const { pathname } = useLocation();

    // ---- Scroll reveal -------------------------------------------------
    useLayoutEffect(() => {
        if (typeof window === 'undefined') return undefined;

        const reduce =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const elements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
        if (!elements.length) return undefined;

        // Reduced motion (or no IntersectionObserver): show everything at once.
        if (reduce || typeof IntersectionObserver === 'undefined') {
            elements.forEach((el) => el.classList.add('reveal', 'is-visible'));
            return undefined;
        }

        // Stagger siblings within the same parent group.
        const groups = new Map();
        elements.forEach((el) => {
            el.classList.add('reveal');
            const parent = el.parentElement;
            if (!groups.has(parent)) groups.set(parent, []);
            groups.get(parent).push(el);
        });
        groups.forEach((list) => {
            const step = Math.min(120, 800 / list.length);
            list.forEach((el, index) => {
                el.style.setProperty('--reveal-delay', `${Math.round(index * step)}ms`);
            });
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
        );

        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [pathname]);

    // ---- Stat count-up -------------------------------------------------
    useLayoutEffect(() => {
        if (typeof window === 'undefined') return undefined;

        const reduce =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce || typeof IntersectionObserver === 'undefined') return undefined;

        const counters = Array.from(document.querySelectorAll('.stats__number'));
        if (!counters.length) return undefined;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    observer.unobserve(el);
                    const target = Number(el.dataset.countTo);
                    if (!Number.isFinite(target)) return;
                    const suffix = el.dataset.countSuffix || '';
                    const useGrouping = target >= 1000;
                    const duration = 1500;
                    const start = performance.now();
                    const step = (now) => {
                        const progress = Math.min(1, (now - start) / duration);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const value = Math.round(target * eased);
                        const formatted = useGrouping ? value.toLocaleString('en-US') : String(value);
                        el.textContent = `${formatted}${suffix}`;
                        if (progress < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                });
            },
            { threshold: 0.4 }
        );

        counters.forEach((el) => {
            const raw = el.textContent.trim();
            const match = raw.match(/^([\d,]+)(.*)$/);
            if (!match) return;
            const target = Number(match[1].replace(/,/g, ''));
            if (!Number.isFinite(target)) return;
            el.dataset.countTo = String(target);
            el.dataset.countSuffix = match[2];
            el.textContent = `0${match[2]}`;
            observer.observe(el);
        });

        return () => observer.disconnect();
    }, [pathname]);

    // ---- Parallax ------------------------------------------------------
    useLayoutEffect(() => {
        if (typeof window === 'undefined') return undefined;

        const reduce =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return undefined;

        const layers = Array.from(document.querySelectorAll(PARALLAX_SELECTOR));
        if (!layers.length) return undefined;

        layers.forEach((el) => el.classList.add('parallax-layer'));

        let ticking = false;

        const update = () => {
            ticking = false;
            const vh = window.innerHeight;
            // Read every rect first (one layout pass), then write every
            // transform, to avoid layout thrashing while scrolling.
            const pending = [];
            for (let i = 0; i < layers.length; i += 1) {
                const el = layers[i];
                const rect = el.getBoundingClientRect();
                if (rect.bottom < -vh || rect.top > vh * 2) continue;
                const progress = (vh - rect.top) / (vh + rect.height || 1);
                pending.push([el, (progress - 0.5) * 70]);
            }
            for (let i = 0; i < pending.length; i += 1) {
                const [el, y] = pending[i];
                el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(1.2)`;
            }
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [pathname]);

    return null;
};

export default SiteMotion;
