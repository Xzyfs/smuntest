import { useEffect, useRef } from 'react';

/**
 * CustomCursor
 * ------------
 * A premium two-part pointer: a crisp dot that tracks the mouse exactly,
 * and a larger ring that trails behind with a silky lag and swells when it
 * passes over anything interactive.
 *
 * Desktop-only (requires a fine pointer) and disabled under
 * `prefers-reduced-motion`. The native cursor is only hidden once this
 * component has successfully mounted, and is restored for text fields.
 */

const INTERACTIVE_SELECTOR =
    'a, button, .btn, .card, .committee-card, .member-card, .contact-card, ' +
    '.resource-card, .sponsor-card, input, textarea, select, [role="button"]';

const CustomCursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

        const { matchMedia } = window;
        if (typeof matchMedia !== 'function') return undefined;
        // Fine pointer only, and never when the user asked for less motion.
        if (!matchMedia('(any-pointer: fine)').matches) return undefined;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        if (typeof requestAnimationFrame !== 'function') return undefined;

        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return undefined;

        const root = document.documentElement;
        root.classList.add('has-custom-cursor');

        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let ringX = targetX;
        let ringY = targetY;
        let scale = 1;
        let targetScale = 1;
        let rafId = 0;
        let running = false;
        let visible = false;

        const writeRing = () => {
            ring.style.transform =
                `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) ` +
                `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        };

        // The loop parks itself once the ring has caught up, so it only burns
        // frames while the pointer is actually moving.
        const tick = () => {
            ringX += (targetX - ringX) * 0.16;
            ringY += (targetY - ringY) * 0.16;
            scale += (targetScale - scale) * 0.16;

            const settled =
                Math.abs(targetX - ringX) < 0.1 &&
                Math.abs(targetY - ringY) < 0.1 &&
                Math.abs(targetScale - scale) < 0.002;

            if (settled) {
                ringX = targetX;
                ringY = targetY;
                scale = targetScale;
                writeRing();
                running = false;
                rafId = 0;
                return;
            }

            writeRing();
            rafId = requestAnimationFrame(tick);
        };

        const startLoop = () => {
            if (!running) {
                running = true;
                rafId = requestAnimationFrame(tick);
            }
        };

        const handleMove = (event) => {
            targetX = event.clientX;
            targetY = event.clientY;
            if (!visible) {
                visible = true;
                dot.style.opacity = '1';
                ring.style.opacity = '1';
            }
            dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
            startLoop();
        };

        const handleOver = (event) => {
            const el = event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;
            targetScale = el ? 2.1 : 1;
            ring.classList.toggle('is-hover', Boolean(el));
            startLoop();
        };

        const hide = () => {
            visible = false;
            dot.style.opacity = '0';
            ring.style.opacity = '0';
        };

        const handleVisibility = () => {
            if (document.hidden && running) {
                cancelAnimationFrame(rafId);
                rafId = 0;
                running = false;
            }
        };

        window.addEventListener('mousemove', handleMove, { passive: true });
        document.addEventListener('mouseover', handleOver, true);
        document.addEventListener('mouseleave', hide);
        window.addEventListener('blur', hide);
        document.addEventListener('visibilitychange', handleVisibility);

        return () => {
            root.classList.remove('has-custom-cursor');
            window.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseover', handleOver, true);
            document.removeEventListener('mouseleave', hide);
            window.removeEventListener('blur', hide);
            document.removeEventListener('visibilitychange', handleVisibility);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <>
            <div ref={ringRef} className="aurora-cursor-ring" aria-hidden="true" />
            <div ref={dotRef} className="aurora-cursor-dot" aria-hidden="true" />
        </>
    );
};

export default CustomCursor;
