import { useEffect, useMemo, useRef } from 'react';

/**
 * FisheyeLens
 * -----------
 * A reusable, dependency-free fisheye "magnifying lens" cursor effect.
 *
 * Instead of drawing a magnifying circle over the page, this applies a real
 * SVG `feDisplacementMap` filter to the live page content. A radial
 * displacement map (generated once, procedurally, with Canvas) is translated
 * to follow an eased cursor position, so the content beneath the cursor is
 * genuinely magnified and gently warped.
 *
 * Safety / UX guarantees:
 *  - Uses a real SVG filter, so it never captures pointer events and never
 *    interferes with clicks, hovers, links, buttons or text selection.
 *  - Does not change layout or the existing design in any way.
 *  - Only mounts on devices with a fine pointer (mouse/trackpad).
 *  - Detaches itself while scrolling / when the pointer leaves, to keep
 *    scrolling perfectly smooth and avoid idle overhead.
 *
 * Props:
 *  - targetSelector: CSS selector of the element to distort (default: main content)
 *  - radius:         radius of the lens area in px
 *  - magnification:  lens zoom factor (0..1, lower = stronger magnification)
 *  - easing:         cursor follow easing per frame (0..1)
 */
const FILTER_ID = 'fisheye-lens-filter';

const clampByte = (value) => (value < 0 ? 0 : value > 255 ? 255 : value);

// Builds a 2R x 2R displacement map:
//  - 50% grey (128,128,128) => zero displacement, so content outside the lens is untouched.
//  - a smooth radial bulge => magnification + subtle warp, fading to zero at the lens edge.
const buildDisplacementMap = (radius, magnification) => {
    const size = Math.max(2, Math.round(radius * 2));
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const image = ctx.createImageData(size, size);
    const data = image.data;
    const center = size / 2;

    // Peak radial offset of our bulge profile (derived from t*(1 - t^2) max at t = 1/sqrt(3)).
    const maxOffset = radius * (1 - magnification) * 0.3849002;
    const scale = maxOffset > 0 ? maxOffset * 2 : 1;

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const dx = x + 0.5 - center;
            const dy = y + 0.5 - center;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const i = (y * size + x) * 4;

            if (dist >= radius) {
                data[i] = 128;
                data[i + 1] = 128;
                data[i + 2] = 128;
                data[i + 3] = 255;
                continue;
            }

            const t = dist / radius;
            const factor = 1 - (1 - magnification) * (1 - t * t); // <1 inside lens, ==1 at edge
            const offX = dx * (factor - 1);
            const offY = dy * (factor - 1);

            data[i] = clampByte(Math.round(128 + (offX / scale) * 255));
            data[i + 1] = clampByte(Math.round(128 + (offY / scale) * 255));
            data[i + 2] = 128;
            data[i + 3] = 255;
        }
    }

    ctx.putImageData(image, 0, 0);
    return { url: canvas.toDataURL('image/png'), scale };
};

// Number of lobes on the amoeba outline.
const AMOEBA_POINTS = 12;

// Joins a ring of points into one smooth, closed path using midpoint
// quadratics, so the outline reads as organic rather than polygonal.
const smoothBlobPath = (pts) => {
    const n = pts.length;
    const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    const start = mid(pts[n - 1], pts[0]);
    let d = `M ${start.x.toFixed(2)} ${start.y.toFixed(2)}`;
    for (let i = 0; i < n; i += 1) {
        const curr = pts[i];
        const m = mid(curr, pts[(i + 1) % n]);
        d += ` Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${m.x.toFixed(2)} ${m.y.toFixed(2)}`;
    }
    return `${d} Z`;
};

// Builds a closed, smooth "amoeba" blob path: evenly spaced vertices whose
// radii are randomised, giving an organic outline (irregular lobes) rather
// than a perfect circle.
const buildAmoebaPath = (radius, pointCount = AMOEBA_POINTS, irregularity = 0.3) => {
    const pts = [];
    for (let i = 0; i < pointCount; i += 1) {
        const angle = (i / pointCount) * Math.PI * 2;
        const r = radius * (1 - irregularity / 2 + Math.random() * irregularity);
        pts.push({ x: radius + Math.cos(angle) * r, y: radius + Math.sin(angle) * r });
    }
    return smoothBlobPath(pts);
};

const FisheyeLens = ({
    targetSelector = '.layout__main',
    radius = 55,
    magnification = 0.50,
    easing = 0.18,
}) => {
    const filterRef = useRef(null);
    const feFloodRef = useRef(null);
    const feImageRef = useRef(null);
    const feDisplacementMapRef = useRef(null);
    const ringRef = useRef(null);
    const pathRef = useRef(null);

    const initialAmoebaPath = useMemo(() => buildAmoebaPath(radius), [radius]);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

        const { matchMedia } = window;
        if (typeof matchMedia !== 'function') return undefined;

        // Require an actual fine pointer (mouse/trackpad) somewhere on the
        // device. This keeps the effect off on phones/tablets (touch only)
        // while still enabling it on touchscreen laptops and 2-in-1s, whose
        // primary device may be reported as coarse even though a trackpad or
        // mouse is present.
        if (!matchMedia('(any-pointer: fine)').matches) return undefined;
        // Feature detection for the SVG filter primitives we rely on.
        if (typeof SVGFEDisplacementMapElement === 'undefined' || typeof SVGFEImageElement === 'undefined') {
            return undefined;
        }
        if (typeof requestAnimationFrame !== 'function') return undefined;

        const target = document.querySelector(targetSelector);
        const filterEl = filterRef.current;
        const feFlood = feFloodRef.current;
        const feImage = feImageRef.current;
        const feDisplacementMap = feDisplacementMapRef.current;
        if (!target || !filterEl || !feFlood || !feImage || !feDisplacementMap) return undefined;

        const map = buildDisplacementMap(radius, magnification);
        if (!map) return undefined;

        const filterValue = `url(#${FILTER_ID})`;
        const half = radius;

        // Per-lobe phase & speed so the outline keeps wobbling organically
        // and continuously (no two lobes in sync, never a static shape).
        const amoebaPhases = Array.from({ length: AMOEBA_POINTS }, () => Math.random() * Math.PI * 2);
        const amoebaSpeeds = Array.from({ length: AMOEBA_POINTS }, () => 0.6 + Math.random() * 1.4);
        const amoebaAmp = 0.16;

        const updateAmoeba = (timeMs) => {
            const path = pathRef.current;
            if (!path) return;
            const t = timeMs * 0.001;
            const pts = [];
            for (let i = 0; i < AMOEBA_POINTS; i += 1) {
                const angle = (i / AMOEBA_POINTS) * Math.PI * 2;
                const wobble =
                    Math.sin(t * amoebaSpeeds[i] + amoebaPhases[i]) * amoebaAmp +
                    Math.sin(t * amoebaSpeeds[i] * 1.8 + amoebaPhases[i] * 1.7) * (amoebaAmp * 0.5);
                const r = radius * (1 + wobble);
                pts.push({ x: radius + Math.cos(angle) * r, y: radius + Math.sin(angle) * r });
            }
            path.setAttribute('d', smoothBlobPath(pts));
        };

        // Configure the filter primitives imperatively. Hyphenated /
        // less-common SVG attribute names are set here so we never depend on
        // React's attribute mapping for anything visually critical.
        filterEl.setAttribute('color-interpolation-filters', 'sRGB');
        feFlood.setAttribute('flood-color', 'rgb(128,128,128)');

        feImage.setAttribute('href', map.url);
        feImage.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', map.url);
        feImage.setAttribute('x', '-99999');
        feImage.setAttribute('y', '-99999');
        feImage.setAttribute('width', String(half * 2));
        feImage.setAttribute('height', String(half * 2));
        feImage.setAttribute('preserveAspectRatio', 'none');

        feDisplacementMap.setAttribute('scale', String(map.scale));
        feDisplacementMap.setAttribute('xChannelSelector', 'R');
        feDisplacementMap.setAttribute('yChannelSelector', 'G');

        console.info('[FisheyeLens] active — radius', radius, 'magnification', magnification);

        if (!target.dataset.fisheyePrevFilter) {
            target.dataset.fisheyePrevFilter = target.style.filter || '';
        }
        const prevFilter = target.dataset.fisheyePrevFilter;

        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let strength = 0; // current bulge intensity (0 = flat, 1 = full lens)
        let targetStrength = 0; // desired intensity
        let rafId = 0;
        let active = false;
        let attached = false;
        let scrolling = false;
        let scrollTimer = 0;

        // Last values written to the (expensive) SVG filter. Writing an
        // identical value still forces the browser to re-rasterise the whole
        // filtered layer, so we only touch the DOM when something changed.
        const OFFSCREEN = -99999;
        let lastMapX = OFFSCREEN;
        let lastMapY = OFFSCREEN;
        let lastScale = NaN;
        let lastRingOpacity = -1;
        let lastRaster = 0;

        // How often (ms) the filter may be repositioned. The lens is eased, so
        // this still reads as perfectly smooth while roughly halving the number
        // of full-page filter re-rasterisations.
        const RASTER_INTERVAL = 1000 / 45;

        const applyMapPosition = (clientX, clientY) => {
            const docX = Math.round(clientX - half);
            const docY = Math.round(clientY + window.scrollY - half);
            if (docX !== lastMapX) {
                feImage.setAttribute('x', String(docX));
                lastMapX = docX;
            }
            if (docY !== lastMapY) {
                feImage.setAttribute('y', String(docY));
                lastMapY = docY;
            }
            const ring = ringRef.current;
            if (ring) {
                // The ring is `position: fixed`, so it uses viewport coords.
                ring.style.transform = `translate3d(${Math.round(clientX - half)}px, ${Math.round(clientY - half)}px, 0)`;
                const opacity = strength * 0.9;
                if (Math.abs(opacity - lastRingOpacity) > 0.01) {
                    ring.style.opacity = String(opacity);
                    lastRingOpacity = opacity;
                }
            }
        };

        const applyScale = (value) => {
            if (Math.abs(value - lastScale) > 0.05) {
                feDisplacementMap.setAttribute('scale', String(value));
                lastScale = value;
            }
        };

        const hideMap = () => {
            if (lastMapX === OFFSCREEN && lastMapY === OFFSCREEN) return;
            feImage.setAttribute('x', String(OFFSCREEN));
            feImage.setAttribute('y', String(OFFSCREEN));
            lastMapX = OFFSCREEN;
            lastMapY = OFFSCREEN;
            const ring = ringRef.current;
            if (ring) {
                ring.style.opacity = '0';
                lastRingOpacity = 0;
            }
        };

        const attach = () => {
            if (attached) return;
            try {
                target.style.filter = filterValue;
                attached = true;
            } catch {
                attached = false;
            }
        };

        const detach = () => {
            if (!attached) return;
            try {
                target.style.filter = prevFilter;
            } catch {
                /* no-op */
            }
            attached = false;
        };

        const stopLoop = () => {
            if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
            }
        };

        const tick = (timeMs) => {
            rafId = 0;
            currentX += (targetX - currentX) * easing;
            currentY += (targetY - currentY) * easing;
            strength += (targetStrength - strength) * easing;

            if (Math.abs(targetX - currentX) < 0.1) currentX = targetX;
            if (Math.abs(targetY - currentY) < 0.1) currentY = targetY;
            if (Math.abs(targetStrength - strength) < 0.005) strength = targetStrength;

            // Fully deflated and idle -> detach the filter and stop the loop.
            if (!active && strength <= 0.001) {
                strength = 0;
                hideMap();
                detach();
                return;
            }

            // Cheap: the amoeba outline lives on its own small overlay SVG, so
            // it can morph every frame without touching the page filter.
            updateAmoeba(timeMs);

            // Expensive: repositioning the lens re-rasterises the filtered
            // layer, so cap the rate and skip writes when nothing changed
            // (e.g. while the cursor is stationary).
            if (timeMs - lastRaster >= RASTER_INTERVAL) {
                lastRaster = timeMs;
                applyScale(map.scale * strength);
                applyMapPosition(currentX, currentY);
            }

            rafId = requestAnimationFrame(tick);
        };

        const ensureLoop = () => {
            if (!rafId) rafId = requestAnimationFrame(tick);
        };

        const activate = () => {
            if (active) return;
            active = true;
            // Fresh appearance: the lens swells up right beneath the pointer.
            if (strength <= 0.001) {
                currentX = targetX;
                currentY = targetY;
                lastRaster = 0;
                applyScale(0);
                applyMapPosition(currentX, currentY);
            }
            targetStrength = 1;
            attach();
            ensureLoop();
        };

        // immediate = true (e.g. while scrolling) snaps flat at once;
        // otherwise the bulge smoothly deflates back into a flat picture.
        const deactivate = (immediate = false) => {
            active = false;
            targetStrength = 0;
            if (immediate) {
                stopLoop();
                strength = 0;
                hideMap();
                detach();
                return;
            }
            ensureLoop();
        };

        const handleMove = (event) => {
            targetX = event.clientX;
            targetY = event.clientY;
            if (scrolling) return;
            if (!active) activate();
            ensureLoop();
        };

        const handleLeave = () => deactivate();

        const handleScroll = () => {
            scrolling = true;
            // Only tear down if there is actually something to tear down.
            if (active || attached) deactivate(true);
            window.clearTimeout(scrollTimer);
            scrollTimer = window.setTimeout(() => {
                scrolling = false;
            }, 150);
        };

        const handleBlur = () => deactivate();

        // Pause all work while the tab is hidden.
        const handleVisibility = () => {
            if (document.hidden) deactivate(true);
        };

        document.addEventListener('mousemove', handleMove, { passive: true });
        document.addEventListener('mouseleave', handleLeave);
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('blur', handleBlur);
        document.addEventListener('visibilitychange', handleVisibility);

        return () => {
            document.removeEventListener('mousemove', handleMove);
            document.removeEventListener('mouseleave', handleLeave);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('blur', handleBlur);
            document.removeEventListener('visibilitychange', handleVisibility);
            window.clearTimeout(scrollTimer);
            stopLoop();
            detach();
        };
    }, [targetSelector, radius, magnification, easing]);

    return (
        <>
            <svg
                ref={ringRef}
                className="fisheye-lens__ring"
                aria-hidden="true"
                focusable="false"
                width={radius * 2}
                height={radius * 2}
                viewBox={`0 0 ${radius * 2} ${radius * 2}`}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    pointerEvents: 'none',
                    opacity: 0,
                    willChange: 'transform, opacity',
                    zIndex: 40,
                }}
            >
                <path
                    ref={pathRef}
                    d={initialAmoebaPath}
                    fill="none"
                    stroke="rgba(224, 116, 40, 0.22)"
                    strokeWidth="1.5"
                    style={{ filter: 'drop-shadow(0 0 10px rgba(224, 116, 40, 0.12))' }}
                />
            </svg>
        <svg
            className="fisheye-lens"
            aria-hidden="true"
            focusable="false"
            width="0"
            height="0"
            style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
        >
            <defs>
                <filter
                    id={FILTER_ID}
                    ref={filterRef}
                    x="-3%"
                    y="-3%"
                    width="106%"
                    height="106%"
                    filterUnits="objectBoundingBox"
                    primitiveUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                >
                    <feFlood ref={feFloodRef} floodColor="rgb(128,128,128)" result="fisheyeBg" />
                    <feImage
                        ref={feImageRef}
                        x="-99999"
                        y="-99999"
                        width={radius * 2}
                        height={radius * 2}
                        preserveAspectRatio="none"
                        result="fisheyeLensMap"
                    />
                    <feComposite in="fisheyeLensMap" in2="fisheyeBg" operator="over" result="fisheyeMap" />
                    <feDisplacementMap
                        ref={feDisplacementMapRef}
                        in="SourceGraphic"
                        in2="fisheyeMap"
                        scale="20"
                        xChannelSelector="R"
                        yChannelSelector="G"
                    />
                </filter>
            </defs>
        </svg>
        </>
    );
};

export default FisheyeLens;
