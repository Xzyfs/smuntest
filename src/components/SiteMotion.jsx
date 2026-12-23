import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTOR = 'main .container > *, [data-reveal]';
const PARALLAX_SELECTOR = '.hero__background, [data-parallax]';

const SiteMotion = () => {
    const { pathname } = useLocation();

    useLayoutEffect(() => {
        if (typeof window === 'undefined') return undefined;

        const reduce =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const elements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
        if (!elements.length) return undefined;

        if (reduce || typeof IntersectionObserver === 'undefined') {
            elements.forEach((el) => el.classList.add('reveal', 'is-visible'));
            return undefined;
        }

        const groups = new Map();
        elements.forEach((el) => {
            el.classList.add('reveal');
            const parent = el.parentElement;
            if (!groups.has(parent)) groups.set(parent, []);
            groups.get(parent).push(el);
        });
        groups.forEach((list) => {
            const step = Math.min(55, 380 / list.length);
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
