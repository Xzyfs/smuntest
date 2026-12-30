import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PASS1_DURATION = 2.2;
const PASS2_DURATION = 2.8;
const MISSILE_LAUNCH = 1.15;
const MISSILE_FLIGHT = 0.9;
const JET_SCALE = 0.45;
const MISSILE_SCALE = 2.0;
const BASE_FOV = 52;
const JET_ALTITUDE = 8.4;
const IMPACT_DEPTH = -10;
const CAMERA_HOME = new THREE.Vector3(0, 0.6, 3);
const CAMERA_FOCUS = new THREE.Vector3(0, 0.4, -12);

const clamp01 = (value) => Math.min(1, Math.max(0, value));

const lerp = (from, to, amount) => from + (to - from) * amount;

const smoothstep = (edge0, edge1, value) => {
    const t = clamp01((value - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
};

const createGlowTexture = (stops, size) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d');
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([offset, color]) => gradient.addColorStop(offset, color));
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
};

const createEnvironmentTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const context = canvas.getContext('2d');
    const sky = context.createLinearGradient(0, 0, 0, canvas.height);
    sky.addColorStop(0, '#4b5870');
    sky.addColorStop(0.38, '#202838');
    sky.addColorStop(0.56, '#0b0f18');
    sky.addColorStop(1, '#03050a');
    context.fillStyle = sky;
    context.fillRect(0, 0, canvas.width, canvas.height);

    const sun = context.createRadialGradient(300, 214, 0, 300, 214, 340);
    sun.addColorStop(0, 'rgba(255,244,228,1)');
    sun.addColorStop(0.2, 'rgba(255,182,130,0.6)');
    sun.addColorStop(1, 'rgba(255,110,70,0)');
    context.fillStyle = sun;
    context.fillRect(0, 0, canvas.width, canvas.height);

    const ember = context.createRadialGradient(824, 292, 0, 824, 292, 380);
    ember.addColorStop(0, 'rgba(198,24,36,0.6)');
    ember.addColorStop(1, 'rgba(120,0,10,0)');
    context.fillStyle = ember;
    context.fillRect(0, 0, canvas.width, canvas.height);

    const texture = new THREE.CanvasTexture(canvas);
    texture.mapping = THREE.EquirectangularReflectionMapping;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
};

const pass1Path = (p, target) => target.set(
    lerp(-26, 30, p),
    JET_ALTITUDE + 0.8 * Math.sin(Math.PI * p),
    -20 + 2 * Math.sin(Math.PI * p)
);

const pass2Path = (p, target) => target.set(
    lerp(26, -32, p),
    JET_ALTITUDE - 0.6 * Math.sin(Math.PI * p),
    -20 + 2 * Math.sin(Math.PI * p)
);

const pass1Roll = (p) => lerp(1.12, -0.5, smoothstep(0, 0.86, p));

const pass2Roll = (p) => lerp(-1.15, 0.46, smoothstep(0, 0.4, p));

const buildJet = (hotGlow) => {
    const jet = new THREE.Group();

    const metalBody = new THREE.MeshStandardMaterial({
        color: 0xa2acbd,
        metalness: 0.94,
        roughness: 0.3,
        envMapIntensity: 1.35
    });
    const metalPanel = new THREE.MeshStandardMaterial({
        color: 0x5c6572,
        metalness: 0.9,
        roughness: 0.44,
        envMapIntensity: 1.2
    });
    const metalDark = new THREE.MeshStandardMaterial({
        color: 0x2b3038,
        metalness: 0.88,
        roughness: 0.52,
        envMapIntensity: 1.05
    });
    const glass = new THREE.MeshStandardMaterial({
        color: 0x0a1a2b,
        metalness: 0.6,
        roughness: 0.05,
        envMapIntensity: 3.1,
        transparent: true,
        opacity: 0.62
    });
    const nozzleMat = new THREE.MeshStandardMaterial({
        color: 0x1e2126,
        metalness: 1.0,
        roughness: 0.4,
        envMapIntensity: 1.15,
        side: THREE.DoubleSide
    });
    const afterburnerMat = new THREE.MeshBasicMaterial({ color: 0xffc27a });

    const profile = [
        [0.06, 7.4], [0.34, 6.4], [0.62, 5.2], [0.9, 3.7], [1.08, 2.2],
        [1.16, 0.6], [1.17, -1.5], [1.11, -3.6], [1.0, -5.6], [0.9, -6.7], [0.86, -7.4]
    ].map(([radius, axial]) => new THREE.Vector2(radius, axial));
    const fuselageGeometry = new THREE.LatheGeometry(profile, 48);
    fuselageGeometry.rotateX(-Math.PI / 2);
    const fuselage = new THREE.Mesh(fuselageGeometry, metalBody);
    fuselage.scale.set(0.9, 0.64, 1.0);
    jet.add(fuselage);

    const wingShape = new THREE.Shape();
    wingShape.moveTo(-5.4, 2.8);
    wingShape.lineTo(-0.9, -0.7);
    wingShape.lineTo(0.9, -0.7);
    wingShape.lineTo(5.4, 2.8);
    wingShape.lineTo(5.4, 3.9);
    wingShape.lineTo(0.9, 3.62);
    wingShape.lineTo(-0.9, 3.62);
    wingShape.lineTo(-5.4, 3.9);
    wingShape.closePath();
    const wingGeometry = new THREE.ExtrudeGeometry(wingShape, { depth: 0.22, bevelEnabled: false, curveSegments: 1 });
    wingGeometry.rotateX(Math.PI / 2);
    wingGeometry.translate(0, 0.11, -0.5);
    const wing = new THREE.Mesh(wingGeometry, metalBody);
    jet.add(wing);

    const flapGeometry = new THREE.BoxGeometry(4.2, 0.14, 0.9);
    [-1, 1].forEach((side) => {
        const flap = new THREE.Mesh(flapGeometry, metalPanel);
        flap.position.set(side * 3.2, 0.02, 2.35);
        flap.rotation.y = side * -0.16;
        jet.add(flap);
    });

    const stabilatorShape = new THREE.Shape();
    stabilatorShape.moveTo(-2.6, 1.2);
    stabilatorShape.lineTo(-0.5, 0.15);
    stabilatorShape.lineTo(0.5, 0.15);
    stabilatorShape.lineTo(2.6, 1.2);
    stabilatorShape.lineTo(2.6, 1.95);
    stabilatorShape.lineTo(0.5, 1.95);
    stabilatorShape.lineTo(-0.5, 1.95);
    stabilatorShape.lineTo(-2.6, 1.95);
    stabilatorShape.closePath();
    const stabilatorGeometry = new THREE.ExtrudeGeometry(stabilatorShape, { depth: 0.15, bevelEnabled: false, curveSegments: 1 });
    stabilatorGeometry.rotateX(Math.PI / 2);
    stabilatorGeometry.translate(0, 0.075, 0);
    const stabilator = new THREE.Mesh(stabilatorGeometry, metalBody);
    stabilator.position.set(0, -0.12, 4.6);
    jet.add(stabilator);

    const finShape = new THREE.Shape();
    finShape.moveTo(-1.05, 0.1);
    finShape.lineTo(0.55, 0.1);
    finShape.lineTo(1.05, 1.75);
    finShape.lineTo(-0.25, 1.95);
    finShape.closePath();
    const finGeometry = new THREE.ExtrudeGeometry(finShape, { depth: 0.13, bevelEnabled: false, curveSegments: 1 });
    finGeometry.rotateY(-Math.PI / 2);
    finGeometry.translate(0.065, 0, 0);
    [-1, 1].forEach((side) => {
        const fin = new THREE.Mesh(finGeometry, metalBody);
        fin.position.set(side * 1.08, 0.34, 4.7);
        fin.rotation.z = side * -0.34;
        jet.add(fin);
    });

    const intakeGeometry = new THREE.BoxGeometry(0.56, 0.8, 2.7);
    const intakeInsetGeometry = new THREE.BoxGeometry(0.42, 0.6, 0.14);
    const rotorGeometry = new THREE.CylinderGeometry(0.24, 0.24, 0.06, 20);
    rotorGeometry.rotateX(Math.PI / 2);
    [-1, 1].forEach((side) => {
        const intake = new THREE.Mesh(intakeGeometry, metalDark);
        intake.position.set(side * 1.16, -0.14, 1.6);
        jet.add(intake);
        const inset = new THREE.Mesh(intakeInsetGeometry, metalDark);
        inset.position.set(side * 1.16, -0.14, 0.3);
        jet.add(inset);
        const rotor = new THREE.Mesh(rotorGeometry, metalPanel);
        rotor.position.set(side * 1.16, -0.14, 0.36);
        jet.add(rotor);
    });

    const canopyGeometry = new THREE.SphereGeometry(1, 30, 20, 0, Math.PI * 2, 0, Math.PI * 0.5);
    canopyGeometry.scale(0.64, 0.62, 1.7);
    canopyGeometry.translate(0, 0.32, -3.0);
    jet.add(new THREE.Mesh(canopyGeometry, glass));

    const cockpitGeometry = new THREE.SphereGeometry(1, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5);
    cockpitGeometry.scale(0.5, 0.34, 1.3);
    cockpitGeometry.translate(0, 0.24, -3.0);
    jet.add(new THREE.Mesh(cockpitGeometry, metalDark));

    const spineGeometry = new THREE.BoxGeometry(0.26, 0.18, 7.4);
    const spine = new THREE.Mesh(spineGeometry, metalPanel);
    spine.position.set(0, 0.62, 1.9);
    jet.add(spine);

    const nozzleGeometry = new THREE.CylinderGeometry(0.46, 0.53, 1.0, 24, 1, true);
    nozzleGeometry.rotateX(Math.PI / 2);
    const discGeometry = new THREE.CircleGeometry(0.42, 24);
    const flameGeometry = new THREE.ConeGeometry(0.38, 2.6, 20, 1, true);
    flameGeometry.rotateX(Math.PI / 2);
    const plumeGeometry = new THREE.ConeGeometry(0.44, 6.8, 20, 1, true);
    plumeGeometry.rotateX(-Math.PI / 2);
    const flameMaterial = new THREE.MeshBasicMaterial({
        color: 0xff8a3a,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
    });
    const plumeMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6a2a,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
    });
    [-1, 1].forEach((side) => {
        const nozzle = new THREE.Mesh(nozzleGeometry, nozzleMat);
        nozzle.position.set(side * 0.6, 0, 6.6);
        jet.add(nozzle);

        const disc = new THREE.Mesh(discGeometry, afterburnerMat);
        disc.position.set(side * 0.6, 0, 7.1);
        jet.add(disc);

        const flame = new THREE.Mesh(flameGeometry, flameMaterial);
        flame.position.set(side * 0.6, 0, 8.2);
        jet.add(flame);

        const plume = new THREE.Mesh(plumeGeometry, plumeMaterial);
        plume.position.set(side * 0.6, 0, 10.4);
        jet.add(plume);

        const engineGlow = new THREE.Sprite(new THREE.SpriteMaterial({
            map: hotGlow,
            color: 0xffa257,
            blending: THREE.AdditiveBlending,
            transparent: true,
            depthWrite: false
        }));
        engineGlow.scale.set(2.2, 2.2, 1);
        engineGlow.position.set(side * 0.6, 0, 7.4);
        jet.add(engineGlow);
    });

    const navMaterialRed = new THREE.SpriteMaterial({
        map: hotGlow, color: 0xff2a2a, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
    });
    const navMaterialGreen = new THREE.SpriteMaterial({
        map: hotGlow, color: 0x33ff66, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
    });
    const leftNav = new THREE.Sprite(navMaterialRed);
    leftNav.scale.set(0.38, 0.38, 1);
    leftNav.position.set(-5.3, 0.06, 3.0);
    jet.add(leftNav);
    const rightNav = new THREE.Sprite(navMaterialGreen);
    rightNav.scale.set(0.38, 0.38, 1);
    rightNav.position.set(5.3, 0.06, 3.0);
    jet.add(rightNav);

    jet.scale.setScalar(JET_SCALE);

    return jet;
};

const createMissile = (hotGlow) => {
    const missile = new THREE.Group();
    const shellMaterial = new THREE.MeshStandardMaterial({
        color: 0xd8dce2,
        metalness: 0.74,
        roughness: 0.32,
        envMapIntensity: 1.25
    });

    const bodyGeometry = new THREE.CylinderGeometry(0.09, 0.09, 0.92, 16);
    bodyGeometry.rotateX(Math.PI / 2);
    missile.add(new THREE.Mesh(bodyGeometry, shellMaterial));

    const noseGeometry = new THREE.ConeGeometry(0.09, 0.36, 16);
    noseGeometry.rotateX(-Math.PI / 2);
    const nose = new THREE.Mesh(noseGeometry, shellMaterial);
    nose.position.z = -0.64;
    missile.add(nose);

    const finGeometry = new THREE.BoxGeometry(0.02, 0.34, 0.26);
    const verticalFin = new THREE.Mesh(finGeometry, shellMaterial);
    verticalFin.position.z = 0.34;
    missile.add(verticalFin);
    const horizontalFin = new THREE.Mesh(finGeometry, shellMaterial);
    horizontalFin.position.z = 0.34;
    horizontalFin.rotation.z = Math.PI / 2;
    missile.add(horizontalFin);

    const exhaust = new THREE.Sprite(new THREE.SpriteMaterial({
        map: hotGlow,
        color: 0xffb066,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false
    }));
    exhaust.scale.set(1.9, 0.7, 1);
    exhaust.position.z = 0.9;
    missile.add(exhaust);
    missile.userData.exhaust = exhaust;

    missile.scale.setScalar(MISSILE_SCALE);

    return missile;
};

const JusticeJet = ({ phase }) => {
    const mountRef = useRef(null);
    const phaseRef = useRef({ name: 'idle', startedAt: 0 });

    useEffect(() => {
        if (phaseRef.current.name !== phase) {
            phaseRef.current = { name: phase, startedAt: performance.now() };
        }
    }, [phase]);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return undefined;

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance'
        });
        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x05060a, 24, 66);

        const camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.1, 600);
        camera.position.copy(CAMERA_HOME);
        camera.lookAt(CAMERA_FOCUS);

        const pmrem = new THREE.PMREMGenerator(renderer);
        const environmentSource = createEnvironmentTexture();
        const environmentTarget = pmrem.fromEquirectangular(environmentSource);
        scene.environment = environmentTarget.texture;
        environmentSource.dispose();
        pmrem.dispose();

        const keyLight = new THREE.DirectionalLight(0xe4ecff, 2.8);
        keyLight.position.set(7, 9, 6);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xff4a52, 1.9);
        rimLight.position.set(-8, 4, -7);
        scene.add(rimLight);

        const fillLight = new THREE.DirectionalLight(0x6d7d99, 0.75);
        fillLight.position.set(2, -6, 5);
        scene.add(fillLight);

        const engineLight = new THREE.PointLight(0xff6a2a, 3.0, 46, 2);
        engineLight.position.set(0, 0, 8);
        scene.add(engineLight);

        const glowTexture = createGlowTexture([
            [0, 'rgba(255,255,255,1)'],
            [0.25, 'rgba(255,255,255,0.55)'],
            [0.6, 'rgba(255,255,255,0.14)'],
            [1, 'rgba(255,255,255,0)']
        ], 128);

        const jet = buildJet(glowTexture);
        jet.visible = false;
        scene.add(jet);

        const missile = createMissile(glowTexture);
        missile.visible = false;
        scene.add(missile);

        const launchPoint = pass2Path(MISSILE_LAUNCH / PASS2_DURATION, new THREE.Vector3());
        launchPoint.y -= 1.2;

        const probe = new THREE.Vector3();
        const direction = new THREE.Vector3();
        const missileDirection = new THREE.Vector3();
        const targetPoint = new THREE.Vector3();

        const resolveTargetPoint = (out) => {
            const element = typeof document !== 'undefined'
                ? document.querySelector('.committee-detail-hero__logo-wrapper')
                : null;
            let ndcX = 0;
            let ndcY = 0.4;
            if (element) {
                const rect = element.getBoundingClientRect();
                const width = window.innerWidth || 1;
                const height = window.innerHeight || 1;
                ndcX = ((rect.left + rect.width / 2) / width) * 2 - 1;
                ndcY = 1 - ((rect.top + rect.height / 2) / height) * 2;
            }
            camera.updateMatrixWorld();
            out.set(ndcX, ndcY, 0.5).unproject(camera);
            out.sub(camera.position).normalize();
            out.multiplyScalar((IMPACT_DEPTH - camera.position.z) / out.z).add(camera.position);
            return out;
        };

        let frame = 0;
        let disposed = false;

        const resize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const aspect = width / height;
            camera.aspect = aspect;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
            const fit = Math.min(1, Math.max(0.44, aspect / 1.7));
            jet.scale.setScalar(JET_SCALE * fit);
        };
        resize();
        window.addEventListener('resize', resize);

        const render = () => {
            if (disposed) return;
            frame = requestAnimationFrame(render);

            const { name, startedAt } = phaseRef.current;
            const now = performance.now();
            const elapsed = (now - startedAt) / 1000;

            let flying = false;
            let progress = 0;

            if (name === 'pass1' || name === 'pass2') {
                const duration = name === 'pass1' ? PASS1_DURATION : PASS2_DURATION;
                const path = name === 'pass1' ? pass1Path : pass2Path;
                const roll = name === 'pass1' ? pass1Roll : pass2Roll;
                progress = clamp01(elapsed / duration);
                path(progress, jet.position);
                path(clamp01(progress + 0.004), probe);
                direction.copy(probe).sub(jet.position);
                if (direction.lengthSq() < 0.000001) direction.set(0, 0, -1);
                direction.normalize();
                jet.lookAt(
                    jet.position.x - direction.x,
                    jet.position.y - direction.y,
                    jet.position.z - direction.z
                );
                jet.rotateZ(roll(progress));
                jet.visible = true;
                flying = true;

                engineLight.visible = true;
                engineLight.position.set(jet.position.x, jet.position.y, jet.position.z + 8);
                engineLight.intensity = 2.6 + 0.7 * Math.sin(now * 0.018) + 0.35 * Math.sin(now * 0.047);
            } else {
                jet.visible = false;
                engineLight.visible = false;
            }

            const flight = elapsed - MISSILE_LAUNCH;
            if (name === 'pass2' && flight >= 0 && flight <= MISSILE_FLIGHT) {
                const k = clamp01(flight / MISSILE_FLIGHT);
                const eased = k * k;
                resolveTargetPoint(targetPoint);
                missile.position.lerpVectors(launchPoint, targetPoint, eased);
                missileDirection.copy(targetPoint).sub(launchPoint).normalize();
                missile.lookAt(
                    missile.position.x - missileDirection.x,
                    missile.position.y - missileDirection.y,
                    missile.position.z - missileDirection.z
                );
                missile.userData.exhaust.scale.set(1.9 + 0.5 * Math.sin(now * 0.05), 0.7 + 0.2 * Math.sin(now * 0.05), 1);
                missile.visible = true;
            } else {
                missile.visible = false;
            }

            if (flying) {
                const targetX = CAMERA_HOME.x + jet.position.x * 0.012;
                const targetY = CAMERA_HOME.y + jet.position.y * 0.012;
                camera.position.x += (targetX - camera.position.x) * 0.05;
                camera.position.y += (targetY - camera.position.y) * 0.05;
            } else {
                camera.position.lerp(CAMERA_HOME, 0.05);
            }

            const targetFov = flying ? BASE_FOV + 7 * Math.sin(Math.PI * progress) : BASE_FOV;
            camera.fov += (targetFov - camera.fov) * 0.12;
            camera.updateProjectionMatrix();
            camera.lookAt(CAMERA_FOCUS);

            renderer.render(scene, camera);

            if (name === 'settled') {
                renderer.render(scene, camera);
                cancelAnimationFrame(frame);
                frame = 0;
            }
        };

        frame = requestAnimationFrame(render);

        return () => {
            disposed = true;
            if (frame) cancelAnimationFrame(frame);
            window.removeEventListener('resize', resize);
            scene.traverse((object) => {
                if (object.geometry) object.geometry.dispose();
                if (object.material) {
                    const materials = Array.isArray(object.material) ? object.material : [object.material];
                    materials.forEach((material) => {
                        if (material.map) material.map.dispose();
                        material.dispose();
                    });
                }
            });
            environmentTarget.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
        };
    }, []);

    return <div className="justice-jetmount" ref={mountRef} aria-hidden="true" />;
};

export default JusticeJet;
