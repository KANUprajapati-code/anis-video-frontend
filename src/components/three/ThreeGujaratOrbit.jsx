import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

/**
 * 3D Celestial / Gujarat Destination Coverage Globe Visualization.
 */
export default function ThreeGujaratOrbit({ className = '' }) {
  const containerRef = useRef(null);
  const { isLight } = useTheme();
  const isLightRef = useRef(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.z = 5.4;

    const group = new THREE.Group();
    scene.add(group);

    const sphereGeo = new THREE.IcosahedronGeometry(1.65, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xd4b46a,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const globe = new THREE.Mesh(sphereGeo, wireMat);
    group.add(globe);

    const ringGeo = new THREE.TorusGeometry(2.15, 0.012, 12, 90);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf7f3e8,
      transparent: true,
      opacity: 0.25,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI * 0.38;
    group.add(orbitRing);

    const dotGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xd4b46a });
    const nodeCoords = [
      [1.2, 0.7, 0.9],
      [-1.0, 0.9, 0.95],
      [0.4, -1.1, 1.15],
      [1.35, -0.35, -0.85],
      [-0.7, 0.4, -1.4],
    ];
    nodeCoords.forEach(([x, y, z]) => {
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.set(x, y, z);
      group.add(dot);
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (isLightRef.current) {
        wireMat.color.setHex(0x8c651c);
        wireMat.opacity = 0.28;
        ringMat.color.setHex(0x5c5347);
        ringMat.opacity = 0.3;
        dotMat.color.setHex(0x9a7426);
      } else {
        wireMat.color.setHex(0xd4b46a);
        wireMat.opacity = 0.2;
        ringMat.color.setHex(0xf7f3e8);
        ringMat.opacity = 0.25;
        dotMat.color.setHex(0xd4b46a);
      }
      group.rotation.y += 0.0035;
      orbitRing.rotation.z -= 0.002;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      sphereGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
