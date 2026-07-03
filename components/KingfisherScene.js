"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function KingfisherScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const width = mount.clientWidth;
    const height = mount.clientHeight;

    // Scene, camera, renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 1, 3000);
    camera.position.set(0, 0, 350);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Glow lights
    const blueLight = new THREE.PointLight(0x00d4ff, 3, 800);
    blueLight.position.set(-150, 80, 150);
    scene.add(blueLight);
    const redLight = new THREE.PointLight(0xff2d55, 3, 800);
    redLight.position.set(150, -60, 150);
    scene.add(redLight);
    scene.add(new THREE.AmbientLight(0x223355, 1.2));

    // --- Build a low-poly kingfisher body (based on classic three.js Bird geometry) ---
    function buildBird() {
      const group = new THREE.Group();

      // Body (elongated diamond)
      const bodyGeo = new THREE.BufferGeometry();
      const bodyVerts = new Float32Array([
        14, 0, 0,   -14, -5, 3,  -14, 0, 0,
        -14, -5, -3, 0, 6, -16,  0, 6, 16,
      ]);
      bodyGeo.setAttribute("position", new THREE.BufferAttribute(bodyVerts, 3));
      bodyGeo.setIndex([0, 2, 1, 4, 0, 1, 0, 4, 5]);
      bodyGeo.computeVertexNormals();
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x1e6fff,
        emissive: 0x0a2a66,
        metalness: 0.4,
        roughness: 0.35,
        side: THREE.DoubleSide,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      group.add(body);

      // Wings (separate meshes so we can flap them independently)
      const wingShape = new Float32Array([
        0, 0, 0,   -40, 4, -18,  -34, 0, 4,
      ]);
      const wingGeo = new THREE.BufferGeometry();
      wingGeo.setAttribute("position", new THREE.BufferAttribute(wingShape, 3));
      wingGeo.setIndex([0, 1, 2]);
      wingGeo.computeVertexNormals();
      const wingMat = new THREE.MeshStandardMaterial({
        color: 0x00d4ff,
        emissive: 0x00394d,
        metalness: 0.3,
        roughness: 0.4,
        side: THREE.DoubleSide,
      });

      const wingL = new THREE.Mesh(wingGeo, wingMat);
      wingL.position.set(-2, 2, 6);
      const wingR = new THREE.Mesh(wingGeo, wingMat.clone());
      wingR.material.color.set(0xff2d55);
      wingR.material.emissive.set(0x4d0016);
      wingR.scale.z = -1;
      wingR.position.set(-2, 2, -6);

      group.add(wingL, wingR);
      group.userData.wingL = wingL;
      group.userData.wingR = wingR;

      // Beak (small red cone)
      const beak = new THREE.Mesh(
        new THREE.ConeGeometry(2, 10, 6),
        new THREE.MeshStandardMaterial({ color: 0xff2d55, emissive: 0x330008 })
      );
      beak.rotation.z = Math.PI / 2;
      beak.position.set(20, 0, 0);
      group.add(beak);

      return group;
    }

    const bird = buildBird();
    scene.add(bird);

    // Soft glowing trail particles
    const trailGeo = new THREE.BufferGeometry();
    const TRAIL_COUNT = 60;
    const trailPositions = new Float32Array(TRAIL_COUNT * 3);
    trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPositions, 3));
    const trailMat = new THREE.PointsMaterial({
      color: 0x00d4ff,
      size: 4,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const trail = new THREE.Points(trailGeo, trailMat);
    scene.add(trail);
    const trailHistory = [];

    // --- Animate ---
    let frame = 0;
    let rafId;
    const clock = new THREE.Clock();

    function animate() {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      frame++;

      // Flight path — a flowing figure-eight-ish curve across the stage
      const x = Math.sin(t * 0.5) * 180;
      const y = Math.sin(t * 1.1) * 60 + Math.sin(t * 0.3) * 20;
      const z = Math.cos(t * 0.5) * 60;
      bird.position.set(x, y, z);

      // Face direction of travel
      const dx = Math.cos(t * 0.5) * 0.5;
      const dy = Math.cos(t * 1.1) * 1.1 * 0.05;
      bird.rotation.z = -dy;
      bird.rotation.y = Math.atan2(-dx, 1) * 0.6;

      // Wing flap
      const flap = Math.sin(t * 14) * 0.9;
      bird.userData.wingL.rotation.z = flap;
      bird.userData.wingR.rotation.z = -flap;

      // Trail
      if (frame % 2 === 0) {
        trailHistory.unshift(bird.position.clone());
        if (trailHistory.length > TRAIL_COUNT) trailHistory.pop();
        for (let i = 0; i < TRAIL_COUNT; i++) {
          const p = trailHistory[i] || bird.position;
          trailPositions[i * 3] = p.x;
          trailPositions[i * 3 + 1] = p.y;
          trailPositions[i * 3 + 2] = p.z;
        }
        trailGeo.attributes.position.needsUpdate = true;
        trailMat.opacity = 0.5;
      }

      renderer.render(scene, camera);
    }
    animate();

    // Resize handling
    function handleResize() {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}