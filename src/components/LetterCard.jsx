import { useEffect, useRef, useState } from 'react';
import './LetterCard.css';

const ERASE_COLOR = '#081734';
const ERASE_RESET_MS = 12000;
const BRUSH_RADIUS = 16;

const LetterCard = ({ letter, layout = 'split', photoSide = 'right' }) => {
    const cardRef = useRef(null);
    const canvasRef = useRef(null);
    const drawingRef = useRef(false);
    const lastPointRef = useRef(null);
    const resetTimerRef = useRef(null);
    const [brushMode, setBrushMode] = useState(false);

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
    };

    const exitBrush = () => {
        clearTimeout(resetTimerRef.current);
        drawingRef.current = false;
        lastPointRef.current = null;
        clearCanvas();
        setBrushMode(false);
    };

    const scheduleReset = () => {
        clearTimeout(resetTimerRef.current);
        resetTimerRef.current = setTimeout(() => {
            drawingRef.current = false;
            lastPointRef.current = null;
            clearCanvas();
            setBrushMode(false);
        }, ERASE_RESET_MS);
    };

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;
        const terms = card.querySelectorAll('.letter-term');
        if (!terms.length) return;

        const handler = (event) => {
            event.preventDefault();
            setBrushMode((prev) => {
                if (prev) {
                    clearTimeout(resetTimerRef.current);
                    clearCanvas();
                    return false;
                }
                return true;
            });
        };

        terms.forEach((term) => term.addEventListener('click', handler));
        return () => terms.forEach((term) => term.removeEventListener('click', handler));
    }, [letter]);

    useEffect(() => {
        if (!brushMode) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));

        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = ERASE_COLOR;
        ctx.fillStyle = ERASE_COLOR;
        ctx.lineWidth = BRUSH_RADIUS * 2;
        scheduleReset();
    }, [brushMode]);

    useEffect(() => {
        if (!brushMode) return;
        const onKey = (event) => {
            if (event.key === 'Escape') exitBrush();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [brushMode]);

    useEffect(() => () => clearTimeout(resetTimerRef.current), []);

    if (!letter) return null;

    const pointFromEvent = (event) => {
        const rect = canvasRef.current.getBoundingClientRect();
        return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const paintTo = (point) => {
        const canvas = canvasRef.current;
        const ctx = canvas && canvas.getContext('2d');
        if (!ctx) return;
        const last = lastPointRef.current;
        if (last) {
            ctx.beginPath();
            ctx.moveTo(last.x, last.y);
            ctx.lineTo(point.x, point.y);
            ctx.stroke();
        } else {
            ctx.beginPath();
            ctx.arc(point.x, point.y, BRUSH_RADIUS, 0, Math.PI * 2);
            ctx.fill();
        }
        lastPointRef.current = point;
    };

    const handlePointerDown = (event) => {
        event.preventDefault();
        drawingRef.current = true;
        lastPointRef.current = null;
        paintTo(pointFromEvent(event));
        scheduleReset();
    };

    const handlePointerMove = (event) => {
        if (!drawingRef.current) return;
        paintTo(pointFromEvent(event));
        scheduleReset();
    };

    const handlePointerUp = () => {
        drawingRef.current = false;
        lastPointRef.current = null;
    };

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

    const eraserCanvas = (
        <canvas
            ref={canvasRef}
            className="letter-card__eraser"
            aria-hidden="true"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onPointerCancel={handlePointerUp}
        />
    );

    const cardClassName = (base) =>
        [
            'letter-card',
            base,
            letter.slug === 'sg' ? 'letter-card--crop' : '',
            brushMode ? 'letter-card--brush' : '',
        ].filter(Boolean).join(' ');

    if (layout === 'wrap') {
        return (
            <div className={cardClassName('letter-card--wrap')} ref={cardRef}>
                {authorBlock}
                {letter.photo && (
                    <div className="letter-card__photo">
                        <img src={letter.photo} alt={letter.photoAlt} loading="lazy" decoding="async" />
                    </div>
                )}
                <div className="letter-card__text">
                    {bodyBlock}
                </div>
                {eraserCanvas}
            </div>
        );
    }

    return (
        <div className={cardClassName(`letter-card--split letter-card--photo-${photoSide}`)} ref={cardRef}>
            <div className="letter-card__text">
                {authorBlock}
                {bodyBlock}
            </div>
            {letter.photo && (
                <div className="letter-card__photo">
                    <img src={letter.photo} alt={letter.photoAlt} loading="lazy" decoding="async" />
                </div>
            )}
            {eraserCanvas}
        </div>
    );
};

export default LetterCard;
