import { useEffect, useRef } from 'react';

/**
 * CustomCursor
 * ------------
 * A minimal orange dot that tracks the pointer exactly.
 *
 * Desktop-only (requires a fine pointer) and disabled under
 * `prefers-reduced-motion`. The native cursor is only hidden once this
 * component has successfully mounted, and is restored for text fields.
 */

const CustomCursor = () => {
    const dotRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

        const { matchMedia } = window;
        if (typeof matchMedia !== 'function') return undefined;
        // Fine pointer only, and never when the user asked for less motion.
        if (!matchMedia('(any-pointer: fine)').matches) return undefined;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

        const dot = dotRef.current;
        if (!dot) return undefined;

        const root = document.documentElement;
        root.classList.add('has-custom-cursor');

        let visible = false;

        const handleMove = (event) => {
            if (!visible) {
                visible = true;
                dot.style.opacity = '1';
            }
            dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
        };

        const hide = () => {
            visible = false;
            dot.style.opacity = '0';
        };

        window.addEventListener('mousemove', handleMove, { passive: true });
        document.addEventListener('mouseleave', hide);
        window.addEventListener('blur', hide);

        return () => {
            root.classList.remove('has-custom-cursor');
            window.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseleave', hide);
            window.removeEventListener('blur', hide);
        };
    }, []);

    return <div ref={dotRef} className="aurora-cursor-dot" aria-hidden="true" />;
};

export default CustomCursor;
