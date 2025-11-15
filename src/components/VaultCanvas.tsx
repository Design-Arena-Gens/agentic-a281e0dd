"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function VaultCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    const container = containerRef.current!;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0f14);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0.6, 0.4, 3.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // Lights for premium metallic feel
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    const dir1 = new THREE.DirectionalLight(0xfff3c4, 1.2);
    dir1.position.set(2, 2, 3);
    scene.add(dir1);

    const dir2 = new THREE.DirectionalLight(0x9bb0c8, 0.8);
    dir2.position.set(-3, -1, -2);
    scene.add(dir2);

    // Vault-like torus + ring stack
    const group = new THREE.Group();

    const gold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xd4af37),
      metalness: 0.95,
      roughness: 0.25,
      clearcoat: 0.6,
      clearcoatRoughness: 0.1,
      sheen: 0.2,
    });

    const steel = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x9aa4ad),
      metalness: 0.9,
      roughness: 0.35,
      reflectivity: 0.9,
    });

    const torusGeom = new THREE.TorusKnotGeometry(0.6, 0.18, 220, 32, 2, 3);
    const torus = new THREE.Mesh(torusGeom, gold);
    torus.castShadow = false;
    torus.receiveShadow = false;
    group.add(torus);

    for (let i = 0; i < 4; i++) {
      const ringGeom = new THREE.TorusGeometry(0.95 + i * 0.08, 0.02, 24, 120);
      const ring = new THREE.Mesh(ringGeom, steel);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.z = -0.2 - i * 0.08;
      group.add(ring);
    }

    scene.add(group);

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    const renderLoop = () => {
      const t = clock.getElapsedTime();
      torus.rotation.x = 0.2 + Math.sin(t * 0.4) * 0.05;
      torus.rotation.y = t * 0.25;
      group.rotation.z = Math.sin(t * 0.15) * 0.05;
      renderer.render(scene, camera);
      rafRef.current = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      container.removeChild(renderer.domElement);
      renderer.dispose();
      torusGeom.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-[420px] md:h-[540px] rounded-2xl border border-white/10 bg-[#0b0f14]" />
  );
}
