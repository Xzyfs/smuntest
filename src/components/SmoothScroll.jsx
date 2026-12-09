import { useEffect } from 'react';

/**
 * SmoothScroll
 * ------------
 * A light, dependency-free inertia scroll: the wheel input nudges a target
 * position which the page eases toward each frame, giving the glide feel of
 * a premium site. It still scrolls the real window, so `window.scrollY`
 * (and therefore the fisheye lens) stays accurate.
 *
 * Disabled for touch input and reduced-motion so it never fights native
 * scrolling on phones/tablets or for users who asked for less motion.
 */

const SmoothScroll = () => {
    useEffect(() => {
        if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

        const { matchMedia } = window;
        if (typeof matchMedia !== 'function') return undefined;
        if (!matchMedia('(any-pointer: fine)').matches) return undefined;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        if (typeof requestAnimationFrame !== 'function') return undefined;

        const rootEl = document.documentElement;
        const previousBehavior = rootEl.style.scrollBehavior;
        // Our own easing replaces the browser's, so avoid double-smoothing.
        rootEl.style.scrollBehavior = 'auto';

        const maxScroll = () => Math.max(0, rootEl.scrollHeight - window.innerHeight);

        let target = window.scrollY;
        let current = target;
        let rafId = 0;
        let running = false;

        const tick = () => {
            current += (target - current) * 0.14;
            if (Math.abs(target - current) < 0.4) {
                current = target;
                running = false;
                window.scrollTo(0, current);
                return;
            }
            window.scrollTo(0, current);
            rafId = requestAnimationFrame(tick);
        };

        const startLoop = () => {
            if (!running) {
                running = true;
                rafId = requestAnimationFrame(tick);
            }
        };

        const handleWheel = (event) => {
            // Let the browser handle zoom gestures and horizontal scrolling.
            if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
            event.preventDefault();
            target = Math.max(0, Math.min(target + event.deltaY, maxScroll()));
            startLoop();
        };

        // Keep in sync with native scrolls (keyboard, anchors, scrollbar drags).
        const handleScroll = () => {
            if (!running) {
                target = window.scrollY;
                current = window.scrollY;
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
            rootEl.style.scrollBehavior = previousBehavior;
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return null;
};

export default SmoothScroll;
