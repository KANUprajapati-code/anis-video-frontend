import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

/**
 * Full-screen luxury Rajwadi 3D Hero Canvas:
 * Subtle golden diya-ember particle field + rotating Rajwadi mandala geometry + mouse parallax.
 */
export default function ThreeHeroCanvas({ className = '' }) {
  const containerRef = useRef(null);
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 8.5;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Rajwadi Mandala / Sacred Geometry Rings in Champagne Gold
    const goldMat = new THREE.MeshBasicMaterial({
      color: 0xd4b46a,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const innerRingGeo = new THREE.TorusGeometry(2.4, 0.012, 16, 96);
    const outerRingGeo = new THREE.TorusGeometry(3.45, 0.01, 16, 120);
    const octGeo = new THREE.RingGeometry(2.75, 2.77, 8, 1);

    const innerRing = new THREE.Mesh(innerRingGeo, goldMat);
    const outerRing = new THREE.Mesh(outerRingGeo, goldMat);
    const octMat = new THREE.MeshBasicMaterial({
      color: 0xf7f3e8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.11,
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    const octMesh2 = octMesh.clone();
    octMesh2.rotation.z = Math.PI / 8;

    const mandalaGroup = new THREE.Group();
    mandalaGroup.add(innerRing, outerRing, octMesh, octMesh2);
    mandalaGroup.position.set(0, 0.15, -1.2);
    rootGroup.add(mandalaGroup);

    // 2. Warm Diya-Ember Gold Particles
    const particleCount = 190;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1;
      speeds[i] = 0.002 + Math.random() * 0.004;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xd4b46a,
      size: 0.055,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      if (isLightRef.current) {
        goldMat.color.setHex(0x8c651c);
        goldMat.opacity = 0.24;
        octMat.color.setHex(0x8c651c);
        octMat.opacity = 0.14;
        particleMat.color.setHex(0x9a7426);
        particleMat.blending = THREE.NormalBlending;
        particleMat.opacity = 0.55;
      } else {
        goldMat.color.setHex(0xd4b46a);
        goldMat.opacity = 0.16;
        octMat.color.setHex(0xf7f3e8);
        octMat.opacity = 0.11;
        particleMat.color.setHex(0xd4b46a);
        particleMat.blending = THREE.AdditiveBlending;
        particleMat.opacity = 0.68;
      }

      const elapsed = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        mandalaGroup.rotation.z = elapsed * 0.05;
        innerRing.rotation.x = Math.sin(elapsed * 0.25) * 0.14;
        outerRing.rotation.y = Math.cos(elapsed * 0.2) * 0.14;

        const posAttr = particleGeo.getAttribute('position');
        for (let i = 0; i < particleCount; i += 1) {
          let y = posAttr.getY(i) + speeds[i];
          if (y > 5) y = -5;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;
      }

      rootGroup.rotation.y += (pointer.x * 0.12 - rootGroup.rotation.y) * 0.04;
      rootGroup.rotation.x += (-pointer.y * 0.08 - rootGroup.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      io.disconnect();
      innerRingGeo.dispose();
      outerRingGeo.dispose();
      octGeo.dispose();
      goldMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}
