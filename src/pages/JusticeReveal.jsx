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

const renderTag = (tag, className, children) => {
    switch (tag) {
        case 'h1':
            return <h1 className={className}>{children}</h1>;
        case 'h2':
            return <h2 className={className}>{children}</h2>;
        case 'h3':
            return <h3 className={className}>{children}</h3>;
        case 'p':
            return <p className={className}>{children}</p>;
        case 'blockquote':
            return <blockquote className={className}>{children}</blockquote>;
        default:
            return <span className={className}>{children}</span>;
    }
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
    const lastRef = useRef(-1);
    const sweptRef = useRef(false);
    const { tokens, count } = useMemo(() => buildTokens(text, mode), [text, mode]);
    const [revealed, setRevealed] = useState(0);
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
        if (prefersReducedMotion || count === 0 || !armed) return undefined;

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
    }, [armed, count, speed, startDelay]);

    if (prefersReducedMotion || count === 0 || !armed) {
        return renderTag(as, className, text);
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

    return renderTag(as, elementClassName, children);
};

export default JusticeReveal;
