import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { resolveMediaUrl } from '../../utils/api';

const MATERIAL_CONFIG = {
  leather: { color: 0x261a14, roughness: 0.55, metalness: 0.14, accent: 0xd4b46a },
  acrylic: { color: 0x15181c, roughness: 0.15, metalness: 0.45, accent: 0xf7f3e8 },
  velvet: { color: 0x56131c, roughness: 0.85, metalness: 0.06, accent: 0xd4b46a },
  linen: { color: 0x3b352c, roughness: 0.78, metalness: 0.08, accent: 0xd4b46a },
};

/**
 * Interactive 3D Wedding Album Showcase using Three.js.
 * Displays real photo textures on the front cover inset AND inside open left/right page spreads.
 */
export default function ThreeAlbumViewer({
  materialPreset = 'leather',
  isOpen = false,
  coverPhotoUrl = '/uploads/public/demo/indian-bride-groom.jpg',
  leftSpreadUrl = '/uploads/public/demo/haldi-ceremony.jpg',
  rightSpreadUrl = '/uploads/public/demo/gujarati-kanyadaan.jpg',
  className = '',
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({ materialPreset, isOpen, coverPhotoUrl, leftSpreadUrl, rightSpreadUrl });

  useEffect(() => {
    stateRef.current = { materialPreset, isOpen, coverPhotoUrl, leftSpreadUrl, rightSpreadUrl };
  }, [materialPreset, isOpen, coverPhotoUrl, leftSpreadUrl, rightSpreadUrl]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 1.85, 5.5);
    camera.lookAt(0, 0, 0);

    const ambient = new THREE.AmbientLight(0xf7f3e8, 0.9);
    const keyLight = new THREE.DirectionalLight(0xfff0cc, 1.7);
    keyLight.position.set(3.5, 5, 4);
    const rimLight = new THREE.DirectionalLight(0xd4b46a, 0.85);
    rimLight.position.set(-4, 2.5, -3);
    scene.add(ambient, keyLight, rimLight);

    const bookGroup = new THREE.Group();
    bookGroup.rotation.x = 0.25;
    bookGroup.rotation.y = -0.3;
    scene.add(bookGroup);

    const preset = MATERIAL_CONFIG[stateRef.current.materialPreset] || MATERIAL_CONFIG.leather;

    const coverMat = new THREE.MeshStandardMaterial({
      color: preset.color,
      roughness: preset.roughness,
      metalness: preset.metalness,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: preset.accent,
      roughness: 0.25,
      metalness: 0.85,
    });
    const pageEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xf7f3e8,
      roughness: 0.85,
      metalness: 0.04,
    });

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    const loadPhotoMat = (url, fallbackColor = 0x2a241e) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.45,
        metalness: 0.05,
      });
      if (url) {
        loader.load(
          url,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            mat.map = tex;
            mat.needsUpdate = true;
          },
          undefined,
          () => {
            mat.color.setHex(fallbackColor);
          }
        );
      } else {
        mat.color.setHex(fallbackColor);
      }
      return mat;
    };

    const frontPhotoMat = loadPhotoMat(resolveMediaUrl(stateRef.current.coverPhotoUrl));
    const leftSpreadMat = loadPhotoMat(resolveMediaUrl(stateRef.current.leftSpreadUrl), 0xefe7d6);
    const rightSpreadMat = loadPhotoMat(resolveMediaUrl(stateRef.current.rightSpreadUrl), 0xefe7d6);

    // Back cover
    const backCoverGeo = new THREE.BoxGeometry(2.6, 0.08, 3.3);
    const backCover = new THREE.Mesh(backCoverGeo, coverMat);
    backCover.position.y = -0.22;
    bookGroup.add(backCover);

    // Inner lay-flat ivory pages block
    const pagesGeo = new THREE.BoxGeometry(2.48, 0.3, 3.18);
    const pages = new THREE.Mesh(pagesGeo, pageEdgeMat);
    pages.position.set(0.03, -0.03, 0);
    bookGroup.add(pages);

    // Right-hand spread photo (visible on top of page block when open)
    const spreadGeo = new THREE.PlaneGeometry(2.28, 2.94);
    const rightPagePhoto = new THREE.Mesh(spreadGeo, rightSpreadMat);
    rightPagePhoto.rotation.x = -Math.PI / 2;
    rightPagePhoto.position.set(0.04, 0.125, 0);
    bookGroup.add(rightPagePhoto);

    // Subtle champagne gutter border on right page
    const borderGeo = new THREE.PlaneGeometry(2.38, 3.04);
    const rightBorder = new THREE.Mesh(borderGeo, accentMat);
    rightBorder.rotation.x = -Math.PI / 2;
    rightBorder.position.set(0.04, 0.122, 0);
    bookGroup.add(rightBorder);

    // Spine
    const spineGeo = new THREE.BoxGeometry(0.14, 0.46, 3.3);
    const spine = new THREE.Mesh(spineGeo, coverMat);
    spine.position.set(-1.26, -0.02, 0);
    bookGroup.add(spine);

    // Hinged Front Cover Pivot
    const coverPivot = new THREE.Group();
    coverPivot.position.set(-1.25, 0.17, 0);
    bookGroup.add(coverPivot);

    const frontCoverGeo = new THREE.BoxGeometry(2.6, 0.08, 3.3);
    const frontCover = new THREE.Mesh(frontCoverGeo, coverMat);
    frontCover.position.set(1.25, 0, 0);
    coverPivot.add(frontCover);

    // Champagne Gold Frame Plaque on Front Cover
    const frameGeo = new THREE.BoxGeometry(1.66, 0.02, 2.06);
    const frameMesh = new THREE.Mesh(frameGeo, accentMat);
    frameMesh.position.set(1.28, 0.042, 0);
    coverPivot.add(frameMesh);

    // Real Photo Inset on Front Cover
    const coverPhotoGeo = new THREE.PlaneGeometry(1.52, 1.92);
    const coverPhotoMesh = new THREE.Mesh(coverPhotoGeo, frontPhotoMat);
    coverPhotoMesh.rotation.x = -Math.PI / 2;
    coverPhotoMesh.position.set(1.28, 0.055, 0);
    coverPivot.add(coverPhotoMesh);

    // Left-hand spread photo (on the inside of the front cover, revealed when opened!)
    const leftBorder = new THREE.Mesh(borderGeo, accentMat);
    leftBorder.rotation.x = Math.PI / 2;
    leftBorder.position.set(1.28, -0.043, 0);
    coverPivot.add(leftBorder);

    const leftPagePhoto = new THREE.Mesh(spreadGeo, leftSpreadMat);
    leftPagePhoto.rotation.x = Math.PI / 2;
    leftPagePhoto.position.set(1.28, -0.046, 0);
    coverPivot.add(leftPagePhoto);

    // Pointer Drag Orbit
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.3;
    let targetRotX = 0.25;

    const onDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.01;
      targetRotX = Math.max(-0.4, Math.min(1.15, targetRotX + dy * 0.008));
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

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
    let currentOpenAngle = 0;
    let lastPreset = stateRef.current.materialPreset;

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (stateRef.current.materialPreset !== lastPreset) {
        lastPreset = stateRef.current.materialPreset;
        const nextCfg = MATERIAL_CONFIG[lastPreset] || MATERIAL_CONFIG.leather;
        coverMat.color.setHex(nextCfg.color);
        coverMat.roughness = nextCfg.roughness;
        coverMat.metalness = nextCfg.metalness;
        accentMat.color.setHex(nextCfg.accent);
      }

      if (!isDragging) {
        targetRotY += stateRef.current.isOpen ? 0.0012 : 0.003;
      }

      bookGroup.rotation.y += (targetRotY - bookGroup.rotation.y) * 0.08;
      bookGroup.rotation.x += (targetRotX - bookGroup.rotation.x) * 0.08;

      const targetOpen = stateRef.current.isOpen ? Math.PI * 0.88 : 0;
      currentOpenAngle += (targetOpen - currentOpenAngle) * 0.08;
      coverPivot.rotation.z = currentOpenAngle;

      // Subtle camera zoom out when open so full 2-page spread fits cleanly
      const targetCamZ = stateRef.current.isOpen ? 6.5 : 5.3;
      camera.position.z += (targetCamZ - camera.position.z) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      resizeObserver.disconnect();
      backCoverGeo.dispose();
      pagesGeo.dispose();
      spineGeo.dispose();
      frontCoverGeo.dispose();
      frameGeo.dispose();
      coverPhotoGeo.dispose();
      spreadGeo.dispose();
      borderGeo.dispose();
      coverMat.dispose();
      accentMat.dispose();
      pageEdgeMat.dispose();
      frontPhotoMat.dispose();
      leftSpreadMat.dispose();
      rightSpreadMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`cursor-grab active:cursor-grabbing select-none ${className}`}
      title="Drag to rotate 3D album"
    />
  );
}
