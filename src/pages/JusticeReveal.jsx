import { useEffect, useMemo, useRef, useState } from 'react';

const prefersReducedMotion = typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const buildTokens = (text, mode) => {
    const parts = String(text).split(/(\s+)/);
    const tokens = [];
    let count = 0;
    parts.forEach((part) => {
        if (part === '') return;
        if (/^\s+$/.test(part)) {
            tokens.push({ space: true });
            return;
        }
        const word = part.replace(/[^A-Za-z]/g, '').toUpperCase();
        if (mode === 'char') {
            const chars = part.split('').map((char) => ({ text: char, index: count++, word }));
            tokens.push({ chars });
        } else {
            tokens.push({ chars: [{ text: part, index: count++, word }] });
        }
    });
    return { tokens, count };
};

const JusticeReveal = ({
    text,
    as = 'span',
    mode = 'char',
    className = '',
    armed = true,
    glow = false,
    drip = false,
    bright = null,
    speed = 16,
    startDelay = 160
}) => {
    const nodeRef = useRef(null);
    const lastRef = useRef(-1);
    const sweptRef = useRef(false);
    const { tokens, count } = useMemo(() => buildTokens(text, mode), [text, mode]);
    const [revealed, setRevealed] = useState(0);
    const [swept, setSwept] = useState(false);
    const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

    const brightSet = useMemo(() => {
        if (!bright) return null;
        return new Set(bright.map((word) => word.toUpperCase()));
    }, [bright]);

    const dripSet = useMemo(() => {
        if (!drip || count === 0) return null;
        const letters = [];
        tokens.forEach((token) => {
            if (!token.space) {
                token.chars.forEach((char) => {
                    if (/[a-z]/i.test(char.text)) letters.push(char.index);
                });
            }
        });
        if (letters.length < 4) return null;
        return new Set([
            letters[Math.floor(letters.length * 0.14)],
            letters[Math.floor(letters.length * 0.5)],
            letters[Math.floor(letters.length * 0.84)]
        ]);
    }, [drip, count, tokens]);

    useEffect(() => {
        if (prefersReducedMotion || count === 0 || !armed || inView) return undefined;
        const node = nodeRef.current;
        if (!node) return undefined;
        if (typeof IntersectionObserver === 'undefined') return undefined;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            });
        }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });

        observer.observe(node);
        return () => observer.disconnect();
    }, [armed, count, inView]);

    useEffect(() => {
        if (prefersReducedMotion || count === 0 || !armed || !inView) return undefined;

        let frame = 0;
        const startedAt = performance.now();
        const step = (now) => {
            const elapsed = now - startedAt - startDelay;
            const next = Math.min(count, Math.max(0, Math.floor(elapsed / speed)));
            if (next !== lastRef.current) {
                lastRef.current = next;
                setRevealed(next);
            }
            if (next < count) {
                frame = requestAnimationFrame(step);
                return;
            }
            if (!sweptRef.current) {
                sweptRef.current = true;
                setSwept(true);
            }
        };

        lastRef.current = -1;
        frame = requestAnimationFrame(step);
        return () => cancelAnimationFrame(frame);
    }, [armed, inView, count, speed, startDelay]);

    const Tag = as;

    if (prefersReducedMotion || count === 0 || !armed) {
        return <Tag ref={nodeRef} className={className}>{text}</Tag>;
    }

    const done = revealed >= count;
    const caretIndex = revealed > 0 && revealed < count ? revealed - 1 : -1;

    const children = tokens.map((token, tokenIndex) => {
        if (token.space) return ' ';
        return (
            <span className="jr__w" key={`w${tokenIndex}`}>
                {token.chars.map((char) => {
                    const isBright = brightSet ? brightSet.has(char.word) : false;
                    const isDrip = dripSet ? dripSet.has(char.index) : false;
                    return (
                        <span
                            key={char.index}
                            className={`jr__t${char.index < revealed ? ' is-on' : ''}${char.index === caretIndex ? ' is-typing' : ''}${isBright ? ' is-bright' : ''}${isDrip ? ' is-drip' : ''}`}
                        >
                            {char.text}
                        </span>
                    );
                })}
            </span>
        );
    });

    const elementClassName = `${className} jr jr--${mode}${glow ? ' jr--glow' : ''}${done ? ' is-done' : ''}${glow && swept ? ' is-swept' : ''}`;

    return <Tag ref={nodeRef} className={elementClassName}>{children}</Tag>;
};

export default JusticeReveal;
