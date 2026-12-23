import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SmoothScroll = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

        const { matchMedia } = window;
        if (typeof matchMedia !== 'function') return undefined;
        if (!matchMedia('(any-pointer: fine)').matches) return undefined;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        if (typeof requestAnimationFrame !== 'function') return undefined;

        const rootEl = document.documentElement;
        const previousBehavior = rootEl.style.scrollBehavior;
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
            if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
            event.preventDefault();
            target = Math.max(0, Math.min(target + event.deltaY, maxScroll()));
            startLoop();
        };

        const handleScroll = () => {
            if (!running) {
                target = window.scrollY;
                current = window.scrollY;
            }
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });

        const handleRouteReset = () => {
            target = 0;
            current = 0;
            running = false;
            if (rafId) cancelAnimationFrame(rafId);
            window.scrollTo(0, 0);
        };
        window.addEventListener('smun:scrollreset', handleRouteReset);

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
            window.removeEventListener('smun:scrollreset', handleRouteReset);
            rootEl.style.scrollBehavior = previousBehavior;
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    useEffect(() => {
        window.dispatchEvent(new Event('smun:scrollreset'));
    }, [pathname]);

    return null;
};

export default SmoothScroll;
