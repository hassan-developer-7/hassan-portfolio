"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

import { GoldOrbFallback } from "./GoldOrbFallback";

const PARTICLE_COUNT = 96;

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
    const touchRotation = new THREE.Group();
    touchRotation.rotation.order = "YXZ";
    scene.add(touchRotation);
    touchRotation.add(group);
    group.add(core);

    const orb = new THREE.IcosahedronGeometry(1.15, 1);
    const edges = new THREE.WireframeGeometry(orb);
    const wireMaterial = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.8 });
    const solidMaterial = new THREE.MeshStandardMaterial({
      transparent: true,
      opacity: 0.1,
      roughness: 0.4,
      metalness: 0.7,
    });
    const wire = new THREE.LineSegments(edges, wireMaterial);
    const solid = new THREE.Mesh(orb, solidMaterial);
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
    const track = new THREE.RingGeometry(1.585, 1.601, 96);
    const trackMaterial = new THREE.MeshBasicMaterial({
      transparent: true, opacity: 0.58, side: THREE.DoubleSide,
    });
    const orbits = [-0.55, 0.55].map(angle => {
      const ring = new THREE.Mesh(track, trackMaterial);
      ring.rotation.set(1.15, angle, 0);
      group.add(ring);
      const node = new THREE.Mesh(bead, beadMaterial);
      ring.add(node);
      return node;
    });

    const size = () => {
      const { clientWidth: width, clientHeight: height } = mount;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height, false);
    };

    const applyTheme = () => {
      const gold = getComputedStyle(mount).getPropertyValue("--scene-gold").trim();
      beadMaterial.color.set(gold);
      trackMaterial.color.set(gold);
      wireMaterial.color.set(gold);
      solidMaterial.color.set(gold);
      particleMaterial.color.set(gold);
      point.color.set(gold);
    };

    const resizeObserver = new ResizeObserver(size);
    resizeObserver.observe(mount);
    window.addEventListener("resize", size, { passive: true });

    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });
    size();
    applyTheme();

    const pointer = { x: 0, y: 0 };
    const drag = { id: -1, x: 0, y: 0, scale: 0, rotating: false };
    let yaw = 0;
    let pitch = 0;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return onPointerMove(event);
      if (!event.isPrimary) return;
      drag.id = event.pointerId;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.scale = Math.PI / Math.max(1, mount.clientWidth);
      drag.rotating = false;
      mount.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        if (event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.rotating && Math.abs(dx) < Math.max(5, Math.abs(dy))) return;
        drag.rotating = true;
        yaw += dx * drag.scale;
        pitch = THREE.MathUtils.clamp(pitch + dy * drag.scale, -0.85, 0.85);
        drag.x = event.clientX;
        drag.y = event.clientY;
        return;
      }
      if (!desktop.matches || !event.isPrimary) return;
      const bounds = mount.getBoundingClientRect();
      pointer.x = THREE.MathUtils.clamp((event.clientX - bounds.left) / bounds.width - 0.5, -0.5, 0.5);
      pointer.y = THREE.MathUtils.clamp((event.clientY - bounds.top) / bounds.height - 0.5, -0.5, 0.5);
    };
    const resetPointer = () => { pointer.x = pointer.y = 0; };
    const onTouchEnd = (event: PointerEvent) => {
      if (event.pointerId !== drag.id) return;
      drag.id = -1;
      drag.rotating = false;
      pitch = 0;
    };
    mount.addEventListener("pointerdown", onPointerDown, { passive: true });
    mount.addEventListener("pointermove", onPointerMove, { passive: true });
    mount.addEventListener("pointerup", onTouchEnd, { passive: true });
    mount.addEventListener("pointercancel", onTouchEnd, { passive: true });
    mount.addEventListener("lostpointercapture", onTouchEnd, { passive: true });
    mount.addEventListener("pointerleave", resetPointer, { passive: true });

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
      const dt = previousTime === undefined ? 0 : Math.min((now - previousTime) / 1000, 0.1);
      elapsed += dt;
      const response = drag.rotating ? 22 : 7;
      touchRotation.rotation.y = THREE.MathUtils.damp(touchRotation.rotation.y, yaw, response, dt);
      touchRotation.rotation.x = THREE.MathUtils.damp(touchRotation.rotation.x, pitch, response, dt);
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
      if (inView && !document.hidden && !contextLost && !reducedMotion.matches) {
        frame = requestAnimationFrame(animate);
      }
    };
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncAnimation();
    });
    visibility.observe(mount);
    document.addEventListener("visibilitychange", syncAnimation);
    reducedMotion.addEventListener("change", syncAnimation);

    const onContextLost = () => {
      contextLost = true;
      syncAnimation();
      canvas.hidden = true;
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      contextLost = false;
      canvas.hidden = false;
      setWebglFailed(false);
      syncAnimation();
    };
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      document.removeEventListener("visibilitychange", syncAnimation);
      window.removeEventListener("scroll", updateDepth);
      window.removeEventListener("resize", updateDepth);
      reducedMotion.removeEventListener("change", syncAnimation);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", size);
      mount.removeEventListener("pointerdown", onPointerDown);
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerup", onTouchEnd);
      mount.removeEventListener("pointercancel", onTouchEnd);
      mount.removeEventListener("lostpointercapture", onTouchEnd);
      mount.removeEventListener("pointerleave", resetPointer);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      bead.dispose();
      beadMaterial.dispose();
      track.dispose();
      trackMaterial.dispose();
      orb.dispose();
      edges.dispose();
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
      <div ref={mountRef} className="pointer-events-auto absolute inset-0 touch-pan-y" />
      {webglFailed && <GoldOrbFallback />}
    </div>
  );
}
