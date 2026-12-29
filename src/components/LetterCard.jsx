import { memo, useEffect, useRef } from 'react';
import './LetterCard.css';

const ENTROPY_SLUG = 'dsg';
const RAMP_IN_MS = 1700;
const RAMP_OUT_MS = 1300;
const TOUCH_HOLD_MS = 6000;
const PARTICLE_CAP = 70;

const LetterCard = ({ letter, layout = 'split', photoSide = 'right' }) => {
    const cardRef = useRef(null);
    const particleRef = useRef(null);
    const fragmentRef = useRef(null);
    const paperRef = useRef(null);

    const isEntropy = Boolean(letter && letter.slug === ENTROPY_SLUG);

    useEffect(() => {
        if (!isEntropy) return undefined;
        const card = cardRef.current;
        if (!card) return undefined;
        const term = card.querySelector('.letter-term');
        if (!term) return undefined;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (reduceMotion.matches) return undefined;

        const rand = (n) => {
            const s = Math.sin(n * 12.9898) * 43758.5453;
            return s - Math.floor(s);
        };

        const wrapWords = () => {
            const paragraphs = card.querySelectorAll('.letter-card__body p');
            paragraphs.forEach((paragraph) => {
                const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
                const textNodes = [];
                let node = walker.nextNode();
                while (node) {
                    const parent = node.parentElement;
                    if (parent && !parent.closest('.letter-term') && node.nodeValue.trim()) {
                        textNodes.push(node);
                    }
                    node = walker.nextNode();
                }
                textNodes.forEach((textNode) => {
                    const parts = textNode.nodeValue.split(/(\s+)/);
                    const fragment = document.createDocumentFragment();
                    parts.forEach((part) => {
                        if (!part) return;
                        if (!/\S/.test(part)) {
                            fragment.appendChild(document.createTextNode(part));
                            return;
                        }
                        const span = document.createElement('span');
                        span.className = 'letter-word';
                        span.textContent = part;
                        fragment.appendChild(span);
                    });
                    textNode.parentNode.replaceChild(fragment, textNode);
                });
            });

            card.querySelectorAll('.letter-word').forEach((span, index) => {
                span.style.setProperty('--wx', `${((rand(index + 1) * 2 - 1) * 13).toFixed(2)}px`);
                span.style.setProperty('--wx2', `${((rand(index + 17) * 2 - 1) * 13).toFixed(2)}px`);
                span.style.setProperty('--wy', `${((rand(index + 29) * 2 - 1) * 7).toFixed(2)}px`);
                span.style.setProperty('--wy2', `${((rand(index + 43) * 2 - 1) * 7).toFixed(2)}px`);
                span.style.setProperty('--wr', `${((rand(index + 59) * 2 - 1) * 4).toFixed(2)}deg`);
                span.style.setProperty('--wr2', `${((rand(index + 71) * 2 - 1) * 4).toFixed(2)}deg`);
                span.style.setProperty('--wdur', `${(2.4 + rand(index + 83) * 1.9).toFixed(2)}s`);
                span.style.setProperty('--wi', `${index % 23}`);
            });
        };

        const unwrapWords = () => {
            card.querySelectorAll('.letter-word').forEach((span) => {
                span.replaceWith(document.createTextNode(span.textContent));
            });
            card.querySelectorAll('.letter-card__body p').forEach((paragraph) => paragraph.normalize());
        };

        wrapWords();

        const canvas = particleRef.current;
        const ctx = canvas ? canvas.getContext('2d') : null;
        const particles = [];
        const origin = { x: 0, y: 0 };

        let progress = 0;
        let from = 0;
        let target = 0;
        let startedAt = 0;
        let duration = RAMP_IN_MS;
        let raf = 0;
        let lastFrame = 0;
        let applied = -1;
        let touchTimer = 0;

        const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        const easeOut = (t) => 1 - Math.pow(1 - t, 3);

        const setActive = (on) => {
            card.classList.toggle('letter-card--entropy-active', on);
        };

        const measure = () => {
            const cardBox = card.getBoundingClientRect();
            const termBox = term.getBoundingClientRect();
            origin.x = termBox.left - cardBox.left + termBox.width / 2;
            origin.y = termBox.top - cardBox.top + termBox.height / 2;
        };

        const sizeCanvas = () => {
            if (!canvas || !ctx) return null;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            if (!width || !height) return null;
            if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);
            }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            return { width, height };
        };

        const spawn = (count) => {
            const now = performance.now();
            for (let i = 0; i < count; i += 1) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 16 + Math.random() * 72;
                particles.push({
                    x: origin.x + (Math.random() - 0.5) * 34,
                    y: origin.y + (Math.random() - 0.5) * 22,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 16,
                    r: 0.7 + Math.random() * 1.9,
                    born: now,
                    life: 2200 + Math.random() * 2600,
                    warm: Math.random() < 0.5,
                });
            }
        };

        const drawParticles = (delta) => {
            const size = sizeCanvas();
            if (!size) return;
            ctx.clearRect(0, 0, size.width, size.height);
            if (progress <= 0.01) return;

            const now = performance.now();
            const kept = [];
            ctx.save();
            for (let i = 0; i < particles.length; i += 1) {
                const p = particles[i];
                const age = now - p.born;
                if (age >= p.life) continue;
                const t = age / p.life;
                p.x += p.vx * (delta / 1000);
                p.y += p.vy * (delta / 1000);
                p.vx *= 0.995;
                p.vy = p.vy * 0.995 + 6 * (delta / 1000);
                ctx.globalAlpha = Math.max(0, Math.sin(Math.PI * t) * 0.55 * progress);
                ctx.fillStyle = p.warm ? '#f08838' : '#f8f5f0';
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
                kept.push(p);
            }
            ctx.restore();
            particles.length = 0;
            for (let i = 0; i < kept.length; i += 1) particles.push(kept[i]);
            if (particles.length < PARTICLE_CAP && progress > 0.12) {
                spawn(Math.max(1, Math.round(progress * 3)));
            }
        };

        const applyProgress = (value) => {
            card.style.setProperty('--entropy', value.toFixed(4));
            if (fragmentRef.current) fragmentRef.current.setAttribute('scale', (value * 8).toFixed(2));
            if (paperRef.current) paperRef.current.setAttribute('scale', (value * 20).toFixed(2));
        };

        const frame = (time) => {
            const delta = lastFrame ? Math.min(time - lastFrame, 48) : 16;
            lastFrame = time;
            const t = duration ? Math.min(1, (time - startedAt) / duration) : 1;
            const eased = target > from ? easeInOut(t) : easeOut(t);
            progress = from + (target - from) * eased;

            if (Math.abs(progress - applied) > 0.002) {
                applied = progress;
                applyProgress(progress);
            }

            drawParticles(delta);

            if (t >= 1) {
                progress = target;
                if (applied !== target) {
                    applied = target;
                    applyProgress(target);
                }
                if (target === 0) {
                    particles.length = 0;
                    const size = sizeCanvas();
                    if (size) ctx.clearRect(0, 0, size.width, size.height);
                    setActive(false);
                    raf = 0;
                    lastFrame = 0;
                    return;
                }
            }

            raf = requestAnimationFrame(frame);
        };

        const run = (to) => {
            from = progress;
            target = to;
            duration = to > from ? RAMP_IN_MS : RAMP_OUT_MS;
            startedAt = performance.now();
            if (to === 1) setActive(true);
            if (!raf) {
                lastFrame = 0;
                raf = requestAnimationFrame(frame);
            }
        };

        const start = () => {
            measure();
            run(1);
        };

        const stop = () => {
            run(0);
        };

        const onPointerEnter = (event) => {
            if (event.pointerType === 'touch') return;
            start();
        };

        const onPointerLeave = (event) => {
            if (event.pointerType === 'touch') return;
            stop();
        };

        const onPointerDown = (event) => {
            if (event.pointerType !== 'touch') return;
            window.clearTimeout(touchTimer);
            if (target === 1) {
                stop();
                return;
            }
            start();
            touchTimer = window.setTimeout(stop, TOUCH_HOLD_MS);
        };

        const onFocus = () => start();
        const onBlur = () => stop();
        const onResize = () => {
            measure();
            sizeCanvas();
        };

        term.addEventListener('pointerenter', onPointerEnter);
        term.addEventListener('pointerleave', onPointerLeave);
        term.addEventListener('pointerdown', onPointerDown);
        term.addEventListener('focus', onFocus);
        term.addEventListener('blur', onBlur);
        window.addEventListener('resize', onResize);

        return () => {
            term.removeEventListener('pointerenter', onPointerEnter);
            term.removeEventListener('pointerleave', onPointerLeave);
            term.removeEventListener('pointerdown', onPointerDown);
            term.removeEventListener('focus', onFocus);
            term.removeEventListener('blur', onBlur);
            window.removeEventListener('resize', onResize);
            if (raf) cancelAnimationFrame(raf);
            window.clearTimeout(touchTimer);
            setActive(false);
            card.style.removeProperty('--entropy');
            unwrapWords();
        };
    }, [isEntropy, letter]);

    if (!letter) return null;

    const authorBlock = (
        <div className="letter-card__author">
            <h3 className="letter-card__name">{letter.author}</h3>
            {letter.designationFull && (
                <span className="letter-card__designation font-accent">{letter.designationFull}</span>
            )}
        </div>
    );

    const bodyBlock = (
        <div className="letter-card__body">
            {letter.forthcoming ? (
                <p className="letter-card__forthcoming">Letter forthcoming</p>
            ) : (
                <>
                    {letter.quote && (
                        <p className="letter-card__quote">{letter.quote}</p>
                    )}
                    {letter.quoteAuthor && (
                        <p className="letter-card__quote-author">{letter.quoteAuthor}</p>
                    )}
                    {letter.salutation && (
                        <p className="letter-card__salutation">{letter.salutation}</p>
                    )}
                    {letter.body.map((paragraph, index) => (
                        <p key={index} className="letter-card__paragraph">{paragraph}</p>
                    ))}
                    {letter.closing && letter.closing.map((line, index) => (
                        <p key={index} className="letter-card__closing">{line}</p>
                    ))}
                    {letter.signature && (
                        <p className="letter-card__signature">{letter.signature}</p>
                    )}
                    {letter.signatureRole && (
                        <p className="letter-card__signature-role">{letter.signatureRole}</p>
                    )}
                    {letter.signatureOrg && (
                        <p className="letter-card__signature-role">{letter.signatureOrg}</p>
                    )}
                </>
            )}
        </div>
    );

    const photoBlock = letter.photo ? (
        <div className="letter-card__photo">
            <img src={letter.photo} alt={letter.photoAlt} loading="lazy" decoding="async" />
        </div>
    ) : null;

    const cardClassName = (base) =>
        [
            'letter-card',
            base,
            letter.slug === 'sg' ? 'letter-card--crop' : '',
            isEntropy ? 'letter-card--entropy' : '',
        ].filter(Boolean).join(' ');

    const entropyLayers = isEntropy ? (
        <>
            <div className="letter-card__entropy-bg" aria-hidden="true" />
            <svg className="letter-card__entropy-defs" aria-hidden="true" focusable="false">
                <defs>
                    <filter id="letterEntropyFragment" x="-25%" y="-140%" width="150%" height="380%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.02 0.08" numOctaves="2" seed="7" result="fragment" />
                        <feDisplacementMap ref={fragmentRef} in="SourceGraphic" in2="fragment" scale="0" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                    <filter id="letterEntropyPaper" x="-15%" y="-15%" width="130%" height="130%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="5" result="paper" />
                        <feDisplacementMap ref={paperRef} in="SourceGraphic" in2="paper" scale="0" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </defs>
            </svg>
            <canvas ref={particleRef} className="letter-card__entropy-particles" aria-hidden="true" />
        </>
    ) : null;

    if (layout === 'wrap') {
        return (
            <div className={cardClassName('letter-card--wrap')} ref={cardRef}>
                {entropyLayers}
                {authorBlock}
                {photoBlock}
                <div className="letter-card__text">
                    {bodyBlock}
                </div>
            </div>
        );
    }

    return (
        <div className={cardClassName(`letter-card--split letter-card--photo-${photoSide}`)} ref={cardRef}>
            {entropyLayers}
            <div className="letter-card__text">
                {authorBlock}
                {bodyBlock}
            </div>
            {photoBlock}
        </div>
    );
};

export default memo(LetterCard);
