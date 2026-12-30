import { useEffect, useMemo, useRef, useState } from 'react';

const prefersReducedMotion = typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const registry = new Set();
let ticking = false;

const flush = () => {
    ticking = false;
    registry.forEach((run) => run());
};

const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(flush);
};

const subscribe = (run) => {
    if (registry.size === 0 && typeof window !== 'undefined') {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
    }
    registry.add(run);
    return () => {
        registry.delete(run);
        if (registry.size === 0 && typeof window !== 'undefined') {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        }
    };
};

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

const renderTag = (tag, className, nodeRef, children) => {
    switch (tag) {
        case 'h1':
            return <h1 className={className} ref={nodeRef}>{children}</h1>;
        case 'h2':
            return <h2 className={className} ref={nodeRef}>{children}</h2>;
        case 'h3':
            return <h3 className={className} ref={nodeRef}>{children}</h3>;
        case 'p':
            return <p className={className} ref={nodeRef}>{children}</p>;
        case 'blockquote':
            return <blockquote className={className} ref={nodeRef}>{children}</blockquote>;
        default:
            return <span className={className} ref={nodeRef}>{children}</span>;
    }
};

const JusticeReveal = ({
    text,
    as = 'span',
    mode = 'word',
    className = '',
    armed = true,
    glow = false,
    drip = false,
    bright = null
}) => {
    const [node, setNode] = useState(null);
    const lastRef = useRef(-1);
    const sweptRef = useRef(false);
    const { tokens, count } = useMemo(() => buildTokens(text, mode), [text, mode]);
    const [revealed, setRevealed] = useState(prefersReducedMotion || count === 0 ? count : 0);
    const [swept, setSwept] = useState(false);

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
        if (prefersReducedMotion || count === 0) return undefined;
        const element = node;
        if (!element) return undefined;

        const run = () => {
            const rect = element.getBoundingClientRect();
            const viewport = window.innerHeight || 1;
            const start = viewport * (mode === 'char' ? 0.94 : 0.92);
            const end = viewport * (mode === 'char' ? 0.5 : 0.62);
            const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
            const next = armed ? Math.round(progress * count) : 0;
            if (next !== lastRef.current) {
                lastRef.current = next;
                setRevealed(next);
            }
            if (next >= count && !sweptRef.current) {
                sweptRef.current = true;
                setSwept(true);
            }
        };

        lastRef.current = -1;
        const frame = requestAnimationFrame(run);
        const unsubscribe = subscribe(run);
        return () => {
            cancelAnimationFrame(frame);
            unsubscribe();
        };
    }, [armed, count, mode, node]);

    if (prefersReducedMotion || count === 0) {
        return renderTag(as, className, setNode, text);
    }

    const done = revealed >= count;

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
                            className={`jr__t${char.index < revealed ? ' is-on' : ''}${isBright ? ' is-bright' : ''}${isDrip ? ' is-drip' : ''}`}
                        >
                            {char.text}
                        </span>
                    );
                })}
            </span>
        );
    });

    const elementClassName = `${className} jr jr--${mode}${glow ? ' jr--glow' : ''}${done ? ' is-done' : ''}${glow && swept ? ' is-swept' : ''}`;

    return renderTag(as, elementClassName, setNode, children);
};

export default JusticeReveal;
