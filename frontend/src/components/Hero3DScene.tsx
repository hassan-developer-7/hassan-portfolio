"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 120;
const MOBILE_PARTICLE_COUNT = 48;

import { GoldOrbFallback } from "./GoldOrbFallback";

export default function Hero3DScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const desktop = matchMedia("(min-width: 1024px) and (pointer: fine)");
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: desktop.matches,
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

    const bead = new THREE.SphereGeometry(0.048, 12, 8);
    const beadMaterial = new THREE.MeshBasicMaterial();
    const track = new THREE.RingGeometry(1.59, 1.596, 96);
    const trackMaterial = new THREE.MeshBasicMaterial({
      transparent: true, opacity: 0.38, side: THREE.DoubleSide,
    });
    const orbits = desktop.matches ? [-0.55, 0.55].map(angle => {
      const ring = new THREE.Mesh(track, trackMaterial);
      ring.rotation.set(1.15, angle, 0);
      group.add(ring);
      const node = new THREE.Mesh(bead, beadMaterial);
      ring.add(node);
      return node;
    }) : [];

    const size = () => {
      const { clientWidth: width, clientHeight: height } = mount;
      if (!width || !height) return;
      const compact = !desktop.matches || width < 320;
      wire.geometry = compact ? compactWire : detailedWire;
      solid.geometry = compact ? compactCore : detailedCore;
      particleGeometry.setDrawRange(0, compact ? MOBILE_PARTICLE_COUNT : PARTICLE_COUNT);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(compact ? 1 : THREE.MathUtils.clamp(window.devicePixelRatio || 1, 1, 1.5));
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };

    const applyTheme = () => {
      const gold = getComputedStyle(mount).getPropertyValue("--scene-gold").trim();
      beadMaterial.color.set(gold);
      trackMaterial.color.set(gold);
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
      if (!desktop.matches || !event.isPrimary) return;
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
    let depth = 0;
    const updateDepth = () => {
      depth = desktop.matches ? THREE.MathUtils.clamp(window.scrollY / window.innerHeight, 0, 1) : 0;
    };
    updateDepth();
    window.addEventListener("scroll", updateDepth, { passive: true });
    window.addEventListener("resize", updateDepth);
    let previousTime: number | undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animate = (now: number) => {
      elapsed += previousTime === undefined ? 0 : (now - previousTime) / 1000;
      previousTime = now;
      core.rotation.set(elapsed * 0.07, elapsed * 0.18, 0);
      orbits.forEach((node, i) => {
        const angle = elapsed * (i ? -0.75 : 0.95) + i * Math.PI;
        node.position.set(1.593 * Math.cos(angle), 1.593 * Math.sin(angle), 0);
      });
      group.position.z = THREE.MathUtils.lerp(group.position.z, -depth * 0.65, 0.07);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, depth * 0.42, 0.07);
      group.position.x = THREE.MathUtils.lerp(group.position.x, pointer.x * 0.28, 0.05);
      group.position.y = THREE.MathUtils.lerp(group.position.y, -pointer.y * 0.2 - depth * 0.42, 0.05);
      particles.rotation.y = elapsed * 0.06;
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, pointer.y * 0.6, 0.05);
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, pointer.x * 0.6 + depth * 0.55, 0.05);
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
      window.removeEventListener("scroll", updateDepth);
      window.removeEventListener("resize", updateDepth);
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
      bead.dispose();
      beadMaterial.dispose();
      track.dispose();
      trackMaterial.dispose();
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
