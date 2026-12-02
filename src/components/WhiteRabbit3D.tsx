import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
}

interface WhiteRabbit3DProps {
  size?: number;
  holdingGift?: boolean;
  triggerHappy?: number; // increment to trigger happy jump externally
  onBunnyTap?: () => void;
  className?: string;
  ariaLabel?: string;
}

export const WhiteRabbit3D: React.FC<WhiteRabbit3DProps> = ({
  size = 150,
  holdingGift = false,
  triggerHappy = 0,
  onBunnyTap,
  className = '',
  ariaLabel = 'Interactive 3D white rabbit',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const animStateRef = useRef<{
    targetLookX: number;
    targetLookY: number;
    jumpUntil: number;
    earWaveUntil: number;
    tapCount: number;
  }>({
    targetLookX: 0,
    targetLookY: 0,
    jumpUntil: 0,
    earWaveUntil: 0,
    tapCount: 0,
  });

  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const spawnFloatingHearts = () => {
    const batch: FloatingHeart[] = [0, 1, 2].map((i) => ({
      id: Date.now() + i + Math.random(),
      x: (Math.random() - 0.5) * 60,
      y: -10 - Math.random() * 20,
    }));
    setHearts((prev) => [...prev.slice(-6), ...batch]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id)));
    }, 1100);
  };

  // External happy trigger (e.g. carrot collectible)
  useEffect(() => {
    if (triggerHappy > 0) {
      animStateRef.current.jumpUntil = performance.now() + 900;
      animStateRef.current.earWaveUntil = performance.now() + 1100;
      spawnFloatingHearts();
    }
  }, [triggerHappy]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.55, 4.3);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Soft studio & romantic pink/gold rim lighting
    const hemiLight = new THREE.HemisphereLight(0xfff5f9, 0x3d0823, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(2.2, 4, 3.5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const pinkRim = new THREE.PointLight(0xff4da6, 1.8, 10);
    pinkRim.position.set(-2.2, 1.5, -1.5);
    scene.add(pinkRim);

    const goldFill = new THREE.PointLight(0xf5d061, 1.1, 8);
    goldFill.position.set(2.0, 0.4, 1.8);
    scene.add(goldFill);

    // Materials
    const furMat = new THREE.MeshStandardMaterial({
      color: 0xfffafa,
      roughness: 0.72,
      metalness: 0.04,
    });
    const innerEarMat = new THREE.MeshStandardMaterial({
      color: 0xffa6c9,
      roughness: 0.55,
      metalness: 0.05,
    });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x150812,
      roughness: 0.08,
      metalness: 0.35,
    });
    const highlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const noseMat = new THREE.MeshStandardMaterial({
      color: 0xff6b9e,
      roughness: 0.35,
    });
    const blushMat = new THREE.MeshStandardMaterial({
      color: 0xff8fb8,
      roughness: 0.8,
      transparent: true,
      opacity: 0.55,
    });

    // Root Bunny Group
    const bunnyGroup = new THREE.Group();
    scene.add(bunnyGroup);

    // Soft shadow disc beneath bunny
    const shadowGeo = new THREE.CircleGeometry(0.75, 24);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x090207,
      transparent: true,
      opacity: 0.35,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -0.68;
    scene.add(shadowDisc);

    // Body
    const bodyGroup = new THREE.Group();
    bunnyGroup.add(bodyGroup);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.54, 28, 24), furMat);
    torso.scale.set(0.95, 1.12, 0.92);
    torso.position.set(0, -0.1, 0);
    torso.castShadow = true;
    bodyGroup.add(torso);

    // Fluffy Tail
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 16), furMat);
    tail.position.set(0, -0.34, -0.52);
    bodyGroup.add(tail);

    // Back Paws
    const pawGeo = new THREE.SphereGeometry(0.18, 18, 14);
    const leftBackPaw = new THREE.Mesh(pawGeo, furMat);
    leftBackPaw.scale.set(0.9, 0.65, 1.35);
    leftBackPaw.position.set(-0.28, -0.56, 0.22);
    bodyGroup.add(leftBackPaw);

    const rightBackPaw = new THREE.Mesh(pawGeo, furMat);
    rightBackPaw.scale.set(0.9, 0.65, 1.35);
    rightBackPaw.position.set(0.28, -0.56, 0.22);
    bodyGroup.add(rightBackPaw);

    // Front Paws
    const frontPawGeo = new THREE.SphereGeometry(0.13, 16, 14);
    const leftFrontPaw = new THREE.Mesh(frontPawGeo, furMat);
    leftFrontPaw.scale.set(0.85, 1.15, 0.9);
    leftFrontPaw.position.set(-0.28, -0.04, holdingGift ? 0.44 : 0.36);
    bodyGroup.add(leftFrontPaw);

    const rightFrontPaw = new THREE.Mesh(frontPawGeo, furMat);
    rightFrontPaw.scale.set(0.85, 1.15, 0.9);
    rightFrontPaw.position.set(0.28, -0.04, holdingGift ? 0.44 : 0.36);
    bodyGroup.add(rightFrontPaw);

    // Optional Rose-Gold Gift Box held by bunny
    if (holdingGift) {
      const giftGroup = new THREE.Group();
      giftGroup.position.set(0, -0.06, 0.56);
      const boxMat = new THREE.MeshStandardMaterial({
        color: 0xe87a9f,
        roughness: 0.32,
        metalness: 0.4,
      });
      const ribbonMat = new THREE.MeshStandardMaterial({
        color: 0xf5d061,
        roughness: 0.25,
        metalness: 0.7,
      });
      const boxMesh = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.32, 0.34), boxMat);
      giftGroup.add(boxMesh);
      const ribV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.36), ribbonMat);
      giftGroup.add(ribV);
      const ribH = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.08, 0.36), ribbonMat);
      giftGroup.add(ribH);
      bodyGroup.add(giftGroup);
    }

    // Head Group (follows mouse/touch)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.58, 0.06);
    bunnyGroup.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 28, 24), furMat);
    head.scale.set(1.06, 0.96, 0.98);
    head.castShadow = true;
    headGroup.add(head);

    // Cute Cheeks
    const cheekGeo = new THREE.SphereGeometry(0.16, 16, 14);
    const leftCheek = new THREE.Mesh(cheekGeo, furMat);
    leftCheek.position.set(-0.26, -0.1, 0.32);
    headGroup.add(leftCheek);
    const rightCheek = new THREE.Mesh(cheekGeo, furMat);
    rightCheek.position.set(0.26, -0.1, 0.32);
    headGroup.add(rightCheek);

    // Pink Blush spots
    const blushGeo = new THREE.SphereGeometry(0.075, 12, 12);
    const leftBlush = new THREE.Mesh(blushGeo, blushMat);
    leftBlush.scale.set(1.2, 0.7, 0.4);
    leftBlush.position.set(-0.29, -0.06, 0.42);
    headGroup.add(leftBlush);
    const rightBlush = new THREE.Mesh(blushGeo, blushMat);
    rightBlush.scale.set(1.2, 0.7, 0.4);
    rightBlush.position.set(0.29, -0.06, 0.42);
    headGroup.add(rightBlush);

    // Expressive Glossy Eyes + Catchlights
    const createEye = (x: number) => {
      const eyeGrp = new THREE.Group();
      eyeGrp.position.set(x, 0.06, 0.42);
      const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 16), eyeMat);
      eyeGrp.add(eyeball);
      const glint1 = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), highlightMat);
      glint1.position.set(0.028, 0.032, 0.068);
      eyeGrp.add(glint1);
      const glint2 = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), highlightMat);
      glint2.position.set(-0.02, -0.02, 0.074);
      eyeGrp.add(glint2);
      return eyeGrp;
    };
    const leftEye = createEye(-0.18);
    const rightEye = createEye(0.18);
    headGroup.add(leftEye);
    headGroup.add(rightEye);

    // Tiny Pink Nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), noseMat);
    nose.scale.set(1.25, 0.85, 0.9);
    nose.position.set(0, -0.03, 0.48);
    headGroup.add(nose);

    // Long Ears with Pink Inner Ears
    const createEar = (x: number, tiltZ: number) => {
      const earPivot = new THREE.Group();
      earPivot.position.set(x, 0.38, -0.04);
      earPivot.rotation.z = tiltZ;

      const outerEar = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.46, 10, 16), furMat);
      outerEar.scale.set(0.95, 1, 0.55);
      outerEar.position.y = 0.28;
      earPivot.add(outerEar);

      const innerEar = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.36, 8, 14), innerEarMat);
      innerEar.scale.set(0.9, 1, 0.35);
      innerEar.position.set(0, 0.27, 0.04);
      earPivot.add(innerEar);

      return earPivot;
    };

    const leftEar = createEar(-0.19, 0.16);
    const rightEar = createEar(0.19, -0.16);
    headGroup.add(leftEar);
    headGroup.add(rightEar);

    // Mouse / Touch Look-At Listeners
    const updateLookTarget = (clientX: number, clientY: number) => {
      const nx = (clientX / window.innerWidth - 0.5) * 2;
      const ny = (clientY / window.innerHeight - 0.5) * 2;
      animStateRef.current.targetLookX = Math.max(-0.45, Math.min(0.45, nx * 0.42));
      animStateRef.current.targetLookY = Math.max(-0.28, Math.min(0.28, -ny * 0.25));
    };

    const onMouseMove = (e: MouseEvent) => updateLookTarget(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updateLookTarget(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const animate = (now: number) => {
      const t = (now - start) / 1000;
      const state = animStateRef.current;

      if (!reducedMotion) {
        // Natural breathing
        const breath = Math.sin(t * 2.4) * 0.025;
        bodyGroup.scale.set(1 + breath * 0.5, 1 + breath, 1 + breath * 0.5);

        // Smooth head look-at toward mouse/touch
        headGroup.rotation.y += (state.targetLookX - headGroup.rotation.y) * 0.08;
        headGroup.rotation.x += (-state.targetLookY - headGroup.rotation.x) * 0.08;

        // Periodic natural blinking every ~3.6 seconds
        const blinkCycle = t % 3.6;
        const eyeScaleY = blinkCycle > 3.45 ? 0.12 : 1;
        leftEye.scale.y = eyeScaleY;
        rightEye.scale.y = eyeScaleY;

        // Happy Jump animation
        let jumpY = 0;
        if (now < state.jumpUntil) {
          const progress = 1 - (state.jumpUntil - now) / 900;
          jumpY = Math.abs(Math.sin(progress * Math.PI * 2)) * 0.36;
          bunnyGroup.rotation.y = Math.sin(progress * Math.PI * 2) * 0.18;
        } else {
          bunnyGroup.rotation.y *= 0.9;
        }
        bunnyGroup.position.y = jumpY;
        shadowDisc.scale.setScalar(1 - jumpY * 0.45);

        // Ear Wave animation (idle gentle sway or excited wave)
        if (now < state.earWaveUntil) {
          const wave = Math.sin(t * 16) * 0.32;
          leftEar.rotation.z = 0.2 + wave;
          rightEar.rotation.z = -0.2 - wave;
        } else {
          leftEar.rotation.z = 0.16 + Math.sin(t * 1.9) * 0.05;
          rightEar.rotation.z = -0.16 - Math.sin(t * 1.9 + 0.5) * 0.05;
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [size, holdingGift, reducedMotion]);

  const handleTap = () => {
    const state = animStateRef.current;
    state.tapCount += 1;
    if (state.tapCount % 2 === 1) {
      // Tap 1: Happy Jump
      state.jumpUntil = performance.now() + 900;
    } else {
      // Tap 2: Wave Ears
      state.earWaveUntil = performance.now() + 1200;
    }
    spawnFloatingHearts();
    onBunnyTap?.();
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center cursor-pointer select-none ${className}`}
      style={{ width: size, height: size }}
      onClick={handleTap}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap();
        }
      }}
      title="Tap the bunny! 🐰💖"
    >
      {/* 3D WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Floating Pink Hearts on Touch/Click */}
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            initial={{ opacity: 0, y: h.y, x: h.x, scale: 0.5 }}
            animate={{ opacity: [0, 1, 0], y: h.y - 55, scale: [0.6, 1.2, 0.8] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute top-2 pointer-events-none text-lg sm:text-xl drop-shadow-[0_0_10px_rgba(255,42,141,0.9)]"
          >
            💖
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};
