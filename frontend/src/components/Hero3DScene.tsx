"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* ── Constants ────────────────────────────────────────────────────────── */
const GOLD       = 0xc5a46d;
const GOLD_DIM   = 0x8a6e3f;
const PARTICLE_COUNT = 120;
const MOBILE_BREAKPOINT = 768;

/* ── CSS-only fallback for mobile / no-WebGL ─────────────────────────── */
function GoldOrbFallback() {
  return (
    <div
      className="hidden lg:flex items-center justify-center w-80 h-80 xl:w-96 xl:h-96 rounded-full"
      style={{
        background:
          "radial-gradient(circle at 38% 38%, rgba(216,189,138,0.18) 0%, rgba(197,164,109,0.10) 40%, transparent 70%)",
        border: "1px solid rgba(197,164,109,0.15)",
        boxShadow: "0 0 80px rgba(197,164,109,0.08)",
      }}
      aria-hidden="true"
    />
  );
}

/* ── Three.js scene ───────────────────────────────────────────────────── */
export default function Hero3DScene() {
  const mountRef  = useRef<HTMLDivElement>(null);
  const rafRef    = useRef<number>(0);
  const mouseRef  = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  /* Detect mobile on mount ─────────────────────────────────────────── */
  useEffect(() => {
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
  }, []);

  /* Three.js setup + teardown ──────────────────────────────────────── */
  useEffect(() => {
    if (isMobile) return;

    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth  || 400;
    const H = mount.clientHeight || 400;

    /* ── Renderer ─────────────────────────────────────────────────── */
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha:     true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    /* ── Scene & camera ───────────────────────────────────────────── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
    camera.position.z = 4;

    /* ── Lighting ─────────────────────────────────────────────────── */
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const point = new THREE.PointLight(GOLD, 1.8, 20);
    point.position.set(3, 3, 3);
    scene.add(point);

    /* ── Root group (mouse tilt applied here) ─────────────────────── */
    const group = new THREE.Group();
    scene.add(group);

    /* ── Core icosahedron wireframe ───────────────────────────────── */
    const icoGeo  = new THREE.IcosahedronGeometry(1.1, 1);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color:       GOLD,
      transparent: true,
      opacity:     0.75,
    });
    const wireframe = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireframe);

    /* Inner solid icosahedron — very subtle fill ─────────────────── */
    const solidMat = new THREE.MeshStandardMaterial({
      color:       GOLD_DIM,
      transparent: true,
      opacity:     0.06,
      roughness:   0.4,
      metalness:   0.9,
      wireframe:   false,
    });
    const solid = new THREE.Mesh(icoGeo, solidMat);
    group.add(solid);

    /* ── Gold particles in a sphere shell ─────────────────────────── */
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      /* Uniform distribution on a sphere shell, r ∈ [1.6, 2.6] */
      const r     = 1.6 + Math.random() * 1.0;
      const theta = Math.acos(2 * Math.random() - 1);
      const phi   = 2 * Math.PI * Math.random();
      positions[i * 3]     = r * Math.sin(theta) * Math.cos(phi);
      positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = r * Math.cos(theta);
    }
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const ptMat = new THREE.PointsMaterial({
      color:       GOLD,
      size:        0.025,
      transparent: true,
      opacity:     0.55,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(ptGeo, ptMat);
    group.add(particles);

    /* ── Resize handler ───────────────────────────────────────────── */
    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", onResize, { passive: true });

    /* ── Mouse tracking ───────────────────────────────────────────── */
    const onMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      /* Normalise to –0.5 … 0.5 */
      mouseRef.current.x = (e.clientX - rect.left) / rect.width  - 0.5;
      mouseRef.current.y = (e.clientY - rect.top)  / rect.height - 0.5;
    };
    mount.addEventListener("mousemove", onMouseMove);

    /* ── Animation loop ───────────────────────────────────────────── */
    const clock = new THREE.Clock();

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      /* Slow auto-rotation */
      wireframe.rotation.y  = t * 0.18;
      wireframe.rotation.x  = t * 0.07;
      solid.rotation.y      = t * 0.18;
      solid.rotation.x      = t * 0.07;
      particles.rotation.y  = t * 0.06;

      /* Smooth mouse-driven tilt on the whole group via lerp */
      targetRef.current.x += (mouseRef.current.y * 0.6 - targetRef.current.x) * 0.05;
      targetRef.current.y += (mouseRef.current.x * 0.6 - targetRef.current.y) * 0.05;
      group.rotation.x = targetRef.current.x;
      group.rotation.y = targetRef.current.y;

      renderer.render(scene, camera);
    };
    animate();

    /* ── Cleanup ──────────────────────────────────────────────────── */
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      mount.removeEventListener("mousemove", onMouseMove);

      icoGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      solidMat.dispose();
      ptGeo.dispose();
      ptMat.dispose();

      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [isMobile]);

  /* Mobile / fallback render ───────────────────────────────────────── */
  if (isMobile || webglFailed) {
    return <GoldOrbFallback />;
  }

  return (
    <div
      ref={mountRef}
      className="hidden lg:block w-80 h-80 xl:w-96 xl:h-96"
      aria-hidden="true"
      style={{ cursor: "none" }}
    />
  );
}
