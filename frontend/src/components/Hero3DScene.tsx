"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 120;
const MOBILE_PARTICLE_COUNT = 48;

function GoldOrbFallback() {
  return (
    <div className="absolute inset-5 grid place-items-center rounded-full bg-[radial-gradient(circle,var(--wash),transparent_70%)] text-accent">
      <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" className="w-full max-w-48 opacity-80 motion-safe:animate-float">
        <circle cx="80" cy="80" r="73" strokeDasharray="1 9" opacity=".5" />
        <path d="M80 24 131 53v54l-51 29-51-29V53l51-29Zm0 0 32 56-32 56-32-56 32-56ZM29 53h102M29 107h102M29 53l51 83 51-83M29 107l51-83 51 83" />
      </svg>
    </div>
  );
}

export default function Hero3DScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      const fallbackFrame = requestAnimationFrame(() => setWebglFailed(true));
      return () => cancelAnimationFrame(fallbackFrame);
    }

    const canvas = renderer.domElement;
    canvas.className = "absolute inset-0 block h-full w-full";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
    camera.position.z = 4.5;
    const point = new THREE.PointLight(0xffffff, 1.8, 20);
    point.position.set(3, 3, 3);
    scene.add(point);

    const group = new THREE.Group();
    const core = new THREE.Group();
    scene.add(group);
    group.add(core);

    const compactCore = new THREE.IcosahedronGeometry(1.15, 0);
    const detailedCore = new THREE.IcosahedronGeometry(1.15, 1);
    const compactWire = new THREE.WireframeGeometry(compactCore);
    const detailedWire = new THREE.WireframeGeometry(detailedCore);
    const wireMaterial = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.8 });
    const solidMaterial = new THREE.MeshStandardMaterial({
      transparent: true,
      opacity: 0.1,
      roughness: 0.4,
      metalness: 0.7,
    });
    const wire = new THREE.LineSegments(compactWire, wireMaterial);
    const solid = new THREE.Mesh(compactCore, solidMaterial);
    core.add(solid, wire);

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const radius = 1.4 + Math.random() * 0.65;
      const theta = Math.acos(2 * Math.random() - 1);
      const phi = 2 * Math.PI * Math.random();
      positions[i * 3] = radius * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = radius * Math.cos(theta);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.026,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    const size = () => {
      const { clientWidth: width, clientHeight: height } = mount;
      if (!width || !height) return;
      const compact = width < 320;
      wire.geometry = compact ? compactWire : detailedWire;
      solid.geometry = compact ? compactCore : detailedCore;
      particleGeometry.setDrawRange(0, compact ? MOBILE_PARTICLE_COUNT : PARTICLE_COUNT);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(THREE.MathUtils.clamp(window.devicePixelRatio || 1, 1, 1.5));
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };

    const applyTheme = () => {
      const gold = getComputedStyle(mount).getPropertyValue("--scene-gold").trim();
      wireMaterial.color.set(gold);
      solidMaterial.color.set(gold);
      particleMaterial.color.set(gold);
      point.color.set(gold);
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(size);
    resizeObserver.observe(mount);
    window.addEventListener("resize", size, { passive: true });

    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });
    size();
    applyTheme();

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      if (!event.isPrimary) return;
      const bounds = mount.getBoundingClientRect();
      pointer.x = THREE.MathUtils.clamp((event.clientX - bounds.left) / bounds.width - 0.5, -0.5, 0.5);
      pointer.y = THREE.MathUtils.clamp((event.clientY - bounds.top) / bounds.height - 0.5, -0.5, 0.5);
    };
    const resetPointer = () => { pointer.x = pointer.y = 0; };
    const onTouchEnd = (event: PointerEvent) => {
      if (event.isPrimary && event.pointerType === "touch") resetPointer();
    };
    mount.addEventListener("pointerdown", onPointerMove);
    mount.addEventListener("pointermove", onPointerMove);
    mount.addEventListener("pointerup", onTouchEnd);
    mount.addEventListener("pointercancel", onTouchEnd);
    mount.addEventListener("pointerleave", resetPointer);

    let frame = 0;
    let elapsed = 0;
    let previousTime: number | undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animate = (now: number) => {
      elapsed += previousTime === undefined ? 0 : (now - previousTime) / 1000;
      previousTime = now;
      core.rotation.set(elapsed * 0.07, elapsed * 0.18, 0);
      particles.rotation.y = elapsed * 0.06;
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, pointer.y * 0.6, 0.05);
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, pointer.x * 0.6, 0.05);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };

    let inView = false;
    let contextLost = false;
    const syncAnimation = () => {
      cancelAnimationFrame(frame);
      previousTime = undefined;
      if (inView && !contextLost && !reducedMotion.matches) {
        frame = requestAnimationFrame(animate);
      }
    };
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncAnimation();
    });
    visibility.observe(mount);
    reducedMotion.addEventListener("change", syncAnimation);

    const onContextLost = () => {
      contextLost = true;
      syncAnimation();
      canvas.hidden = true;
      setWebglFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      reducedMotion.removeEventListener("change", syncAnimation);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", size);
      mount.removeEventListener("pointerdown", onPointerMove);
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerup", onTouchEnd);
      mount.removeEventListener("pointercancel", onTouchEnd);
      mount.removeEventListener("pointerleave", resetPointer);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      compactCore.dispose();
      detailedCore.dispose();
      compactWire.dispose();
      detailedWire.dispose();
      particleGeometry.dispose();
      wireMaterial.dispose();
      solidMaterial.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div ref={mountRef} className="absolute inset-0" style={{ touchAction: "pan-y" }} />
      {webglFailed && <GoldOrbFallback />}
    </div>
  );
}
