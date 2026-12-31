import { useEffect, useRef } from 'react';

const SWEEP_DURATION = 2.8;

const poly = (ctx, points, fill) => {
    ctx.beginPath();
    points.forEach((point, index) => {
        if (index) ctx.lineTo(point[0], point[1]);
        else ctx.moveTo(point[0], point[1]);
    });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = '#262c33';
    ctx.lineWidth = 0.7;
    ctx.stroke();
};

const mirror = (points) => points.concat(
    points.slice(1, -1).reverse().map((point) => [point[0], -point[1]])
);

const AIRFRAME = mirror([
    [100, 0], [80, -6], [44, -11], [22, -18], [8, -19], [-36, -68], [-50, -68],
    [-52, -25], [-62, -24], [-86, -47], [-98, -44], [-92, -17], [-101, -12], [-91, -8], [-95, 0]
]);

const drawJet = (ctx, x, y, angle, scale, roll, time) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale * 0.72 * roll);

    [-7, 7].forEach((offset) => {
        const length = 38 + Math.sin(time * 90 + offset) * 7;
        const flame = ctx.createLinearGradient(-95, 0, -95 - length, 0);
        flame.addColorStop(0, '#ffffff');
        flame.addColorStop(0.25, '#ffb347');
        flame.addColorStop(1, 'rgba(255, 32, 0, 0)');
        ctx.fillStyle = flame;
        ctx.beginPath();
        ctx.moveTo(-95, offset - 4.5);
        ctx.lineTo(-95 - length, offset);
        ctx.lineTo(-95, offset + 4.5);
        ctx.fill();
    });

    const skin = ctx.createLinearGradient(0, -68, 0, 68);
    skin.addColorStop(0, '#525c67');
    skin.addColorStop(0.34, '#c2cbd3');
    skin.addColorStop(0.52, '#9ba5af');
    skin.addColorStop(0.72, '#78828d');
    skin.addColorStop(1, '#464e58');
    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 12;
    poly(ctx, AIRFRAME, skin);
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    [1, -1].forEach((side) => {
        poly(ctx, [[8, -19 * side], [-36, -68 * side], [-41, -68 * side], [1, -19 * side]], '#8b949e');
        poly(ctx, [[-38, -30 * side], [-46, -62 * side], [-50, -62 * side], [-50, -30 * side]], '#a4aeb7');
        poly(ctx, [[30, -13 * side], [12, -19 * side], [14, -12 * side]], '#171b20');
        poly(ctx, [[-46, -13 * side], [-74, -33 * side], [-89, -32 * side], [-80, -13 * side]], '#7d8792');
        poly(ctx, [[-84, -3 * side], [-97, -3 * side], [-99, -11 * side], [-86, -12 * side]], '#2b3037');
        poly(ctx, [[18, -20 * side], [-6, -44 * side], [-26, -60 * side], [-30, -46 * side], [-14, -30 * side], [4, -24 * side]], 'rgba(96, 106, 118, 0.5)');
        poly(ctx, [[-30, -32 * side], [-46, -52 * side], [-36, -55 * side], [-24, -40 * side]], 'rgba(216, 223, 229, 0.32)');
    });

    ctx.strokeStyle = 'rgba(32, 38, 44, 0.5)';
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    [1, -1].forEach((side) => {
        ctx.moveTo(70, -4 * side);
        ctx.lineTo(-84, -8 * side);
        ctx.moveTo(-4, -20 * side);
        ctx.lineTo(-48, -50 * side);
        ctx.moveTo(-20, -10 * side);
        ctx.lineTo(-30, -22 * side);
        ctx.lineTo(-48, -22 * side);
    });
    ctx.stroke();

    const canopy = ctx.createLinearGradient(34, -6, 70, 6);
    canopy.addColorStop(0, '#161b20');
    canopy.addColorStop(0.55, '#b8853a');
    canopy.addColorStop(0.75, '#f4dfa6');
    canopy.addColorStop(1, '#2a2418');
    ctx.fillStyle = canopy;
    ctx.beginPath();
    ctx.ellipse(51, 0, 21, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
};

const JusticeJet = ({ phase, onComplete }) => {
    const canvasRef = useRef(null);
    const frameRef = useRef(0);
    const completeRef = useRef(onComplete);

    useEffect(() => {
        completeRef.current = onComplete;
    }, [onComplete]);

    useEffect(() => {
        if (phase !== 'sweep') return undefined;
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;

        let width = window.innerWidth;
        let height = window.innerHeight;

        const applySize = () => {
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        };
        applySize();
        window.addEventListener('resize', applySize);

        const scale = Math.max(0.55, Math.min(width / 1500, height / 820));
        const from = -110 * scale - 60;
        const to = width + 140 * scale + 160;
        const startedAt = performance.now();

        const directors = document.querySelector('.committee-directors');
        const directorsTop = directors ? directors.getBoundingClientRect().top : height * 0.4;
        const flightY = Math.max(height * 0.1, Math.min(directorsTop - 120, height * 0.45));

        const frame = (now) => {
            const elapsed = (now - startedAt) / 1000;
            const progress = Math.min(elapsed / SWEEP_DURATION, 1);
            const x = from + (to - from) * progress;
            const y = flightY + Math.sin(progress * Math.PI) * -10;

            ctx.clearRect(0, 0, width, height);

            if (progress < 1) {
                drawJet(ctx, x, y, 0, scale, 1, elapsed);
                frameRef.current = requestAnimationFrame(frame);
                return;
            }

            frameRef.current = 0;
            if (completeRef.current) completeRef.current();
        };

        frameRef.current = requestAnimationFrame(frame);

        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
            frameRef.current = 0;
            window.removeEventListener('resize', applySize);
            ctx.clearRect(0, 0, width, height);
        };
    }, [phase]);

    return (
        <div className="justice-jetmount" aria-hidden="true">
            <canvas ref={canvasRef} />
        </div>
    );
};

export default JusticeJet;
