import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CanvasSceneProps {
  scrollY: number;
}

export default function CanvasScene({ scrollY }: CanvasSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Sync scrollY to a mutable ref for the Three.js loop to avoid re-initializing
  useEffect(() => {
    scrollRef.current = scrollY;
  }, [scrollY]);

  // Track mouse coordinates
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates (-1 to 1)
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- 1. Scene & Renderer Setup ---
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    // Elegant luxury fog - matching our light theme exactly
    scene.fog = new THREE.FogExp2(0xffffff, 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    // Position camera high up, looking down on the majestic silk landscape
    camera.position.set(0, 15, 30);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.setClearColor(0xffffff, 1.0);
    container.appendChild(renderer.domElement);

    // --- 2. Lighting Architecture ---
    // Ambient light is soft white for our light luxury atmosphere
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    // Accent Gold Spot Light
    const goldLight = new THREE.PointLight(0xC9A45B, 8.0, 100);
    goldLight.position.set(15, 20, 10);
    scene.add(goldLight);

    // Accent Cyan Spot Light
    const cyanLight = new THREE.PointLight(0x00E5FF, 6.0, 100);
    cyanLight.position.set(-15, 10, -5);
    scene.add(cyanLight);

    // Ambient top soft white light
    const topLight = new THREE.DirectionalLight(0xffffff, 0.5);
    topLight.position.set(0, 30, 0);
    scene.add(topLight);

    // --- 3. Procedural Silk Landscape Mesh ---
    // A high-density grid plane to represent our black silk terrain
    const terrainWidth = 140;
    const terrainHeight = 140;
    const segments = 100;
    const terrainGeo = new THREE.PlaneGeometry(terrainWidth, terrainHeight, segments, segments);
    terrainGeo.rotateX(-Math.PI / 2); // Orient horizontally

    // Store original vertical positions to calculate wave heights dynamically
    const vertices = terrainGeo.attributes.position;
    const count = vertices.count;
    const initialY = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      initialY[i] = vertices.getY(i);
    }

    // Material with physical reflection, light pearlescent finish
    const terrainMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3f4f6,
      roughness: 0.35,
      metalness: 0.3,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      flatShading: true, // Creates an elegant low-poly bento/architectural crystal look
      side: THREE.DoubleSide
    });

    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.set(0, -5, -20);
    scene.add(terrainMesh);

    // Add a glowing gold wireframe contour overlay
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xC9A45B,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const terrainWireframe = new THREE.Mesh(terrainGeo, wireframeMat);
    terrainWireframe.position.copy(terrainMesh.position);
    scene.add(terrainWireframe);

    // --- 4. Floating Anti-Gravity Particle Galaxy ---
    const particleCount = 1200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    const particleColors = new Float32Array(particleCount * 3);

    const goldColor = new THREE.Color(0xC9A45B);
    const cyanColor = new THREE.Color(0x00E5FF);
    const whiteColor = new THREE.Color(0xffffff);

    for (let i = 0; i < particleCount; i++) {
      // Widespread galaxy structure
      const px = (Math.random() - 0.5) * 90;
      const py = (Math.random() - 0.5) * 60 + 10;
      const pz = (Math.random() - 0.5) * 120 - 10;

      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;

      particleSpeeds[i] = Math.random() * 0.05 + 0.01;

      // Color weights: 40% Gold, 30% Cyan, 30% soft White
      const rand = Math.random();
      let chosenColor = whiteColor;
      if (rand < 0.4) {
        chosenColor = goldColor;
      } else if (rand < 0.7) {
        chosenColor = cyanColor;
      }

      particleColors[i * 3] = chosenColor.r;
      particleColors[i * 3 + 1] = chosenColor.g;
      particleColors[i * 3 + 2] = chosenColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    // Custom round particle shader using canvas-less points mapping
    const pMaterial = new THREE.PointsMaterial({
      size: 0.45,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.NormalBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(particleGeo, pMaterial);
    scene.add(particleSystem);

    // --- 5. Holographic Floating Objects (Innovation Showcase) ---
    // Division 1: Glowing Gold Capsule
    const capsuleGeo = new THREE.CapsuleGeometry(2.0, 4.0, 12, 24);
    const capsuleMat = new THREE.MeshPhysicalMaterial({
      color: 0xC9A45B,
      emissive: 0xC9A45B,
      emissiveIntensity: 0.15,
      roughness: 0.1,
      metalness: 0.8,
      transparent: true,
      opacity: 0.5,
      clearcoat: 1.0,
      wireframe: false
    });
    const capsuleMesh = new THREE.Mesh(capsuleGeo, capsuleMat);
    capsuleMesh.position.set(16, 5, -15);
    scene.add(capsuleMesh);

    // Inner glowing wireframe for Capsule
    const innerWireframeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    const capsuleWire = new THREE.Mesh(capsuleGeo, innerWireframeMat);
    capsuleWire.scale.set(1.05, 1.05, 1.05);
    capsuleMesh.add(capsuleWire);

    // Division 2: Sci-Fi Glowing Cyan Capsule (Floating Torus)
    const ringGeo = new THREE.TorusGeometry(3.5, 0.8, 16, 100);
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: 0x00E5FF,
      emissive: 0x00E5FF,
      emissiveIntensity: 0.2,
      roughness: 0.2,
      metalness: 0.9,
      transparent: true,
      opacity: 0.6,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(-18, 2, -35);
    scene.add(ringMesh);

    // Outer rotating orbital ring for Division 2
    const ringOrbitGeo = new THREE.TorusGeometry(5.0, 0.1, 8, 64);
    const ringOrbitMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
      wireframe: true
    });
    const ringOrbit = new THREE.Mesh(ringOrbitGeo, ringOrbitMat);
    ringOrbit.rotateX(Math.PI / 2);
    ringMesh.add(ringOrbit);

    // Division 3: Futuristic Amber Wireframe Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(3.5, 2);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFB347,
      emissive: 0xFFB347,
      emissiveIntensity: 0.2,
      roughness: 0.1,
      metalness: 0.7,
      transparent: true,
      opacity: 0.45,
      wireframe: true
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.position.set(12, -4, -55);
    scene.add(sphereMesh);

    // Inner core for sphere
    const sphereCoreGeo = new THREE.IcosahedronGeometry(1.8, 1);
    const sphereCoreMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 1.0,
      roughness: 0.0,
      transparent: true,
      opacity: 0.8
    });
    const sphereCore = new THREE.Mesh(sphereCoreGeo, sphereCoreMat);
    sphereMesh.add(sphereCore);


    // --- 6. Animation Loop ---
    const clock = new THREE.Clock();
    let lastScroll = 0;
    let scrollSpeed = 0;

    const animate = () => {
      const time = clock.getElapsedTime();

      // Calculate real-time scroll velocity for momentum physics
      const currentScroll = scrollRef.current;
      scrollSpeed = Math.abs(currentScroll - lastScroll) * 0.04;
      lastScroll += (currentScroll - lastScroll) * 0.08; // smooth inertia transition

      // Mouse influence interpolation
      const targetMouseX = mouseRef.current.x * 3;
      const targetMouseY = mouseRef.current.y * 3;

      // 1. Interactive Camera Anti-Gravity Rig
      // As user scrolls, camera flies along Z depth, orbits subtly, and dives
      const scrollRatio = lastScroll / (document.documentElement.scrollHeight - window.innerHeight || 1);
      
      // Base camera path coordinates driven by scroll
      const targetCamX = Math.sin(scrollRatio * Math.PI) * 12 + targetMouseX;
      const targetCamY = 14 - (scrollRatio * 18) + (targetMouseY * 0.5);
      // Zoom into depth. Move from 30 to -45 based on scroll ratio
      const targetCamZ = 32 - (scrollRatio * 82);

      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;

      // Camera focal focus orbits subtly
      const lookAtTarget = new THREE.Vector3(
        -targetCamX * 0.4, 
        -2 - (scrollRatio * 10), 
        -20 - (scrollRatio * 40)
      );
      camera.lookAt(lookAtTarget);

      // 2. Procedural Mesh Silk Terrain deformation
      const posAttribute = terrainGeo.attributes.position;
      const waveTime = time * 0.6;
      for (let i = 0; i < posAttribute.count; i++) {
        const x = posAttribute.getX(i);
        const y = posAttribute.getZ(i); // Note: PlaneGeometry vertices are (x, y, z) but we rotated it

        // Multi-frequency sine waves matching premium silk fabric flow
        const wave1 = Math.sin(x * 0.08 + waveTime) * Math.cos(y * 0.08 + waveTime) * 3.5;
        const wave2 = Math.cos(x * 0.04 - waveTime * 0.5) * Math.sin(y * 0.05 + waveTime * 0.7) * 4.5;
        const mouseWave = Math.exp(-Math.hypot(x - targetMouseX * 10, y - targetMouseY * 10) / 400) * 4.0;
        
        posAttribute.setY(i, initialY[i] + wave1 + wave2 + mouseWave);
      }
      posAttribute.needsUpdate = true;
      terrainGeo.computeVertexNormals();

      // 3. Floating Particles Gravity Loss
      const particlePos = particleGeo.attributes.position;
      const pointsArray = particlePos.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        // Base upward movement speeded up by scrollSpeed
        const speedMultiplier = 1.0 + scrollSpeed * 22.0;
        pointsArray[i * 3 + 1] += particleSpeeds[i] * speedMultiplier; // Y coordinate

        // Horizontal turbulence
        pointsArray[i * 3] += Math.sin(time + i) * 0.015; // X coordinate
        pointsArray[i * 3 + 2] += Math.cos(time * 0.5 + i) * 0.015; // Z coordinate

        // Wrap around limits
        if (pointsArray[i * 3 + 1] > 40) {
          pointsArray[i * 3 + 1] = -25;
          pointsArray[i * 3] = (Math.random() - 0.5) * 90;
        }
      }
      particlePos.needsUpdate = true;

      // 4. Holographic Objects Dynamic Flight and Rotation
      const floatCycle = Math.sin(time * 1.2) * 0.5;
      
      // Capsule 1
      capsuleMesh.position.y = 4 + floatCycle + (scrollRatio * 8);
      capsuleMesh.rotation.x = time * 0.25 + (scrollRatio * 2);
      capsuleMesh.rotation.y = time * 0.35;
      capsuleWire.rotation.y = -time * 0.5;

      // Ring Mesh 2
      ringMesh.position.y = 1 - floatCycle + (scrollRatio * 12);
      ringMesh.rotation.x = time * 0.15 + (scrollRatio * 1.5);
      ringMesh.rotation.y = -time * 0.35;
      ringOrbit.rotation.z = time * 0.8;

      // Sphere Mesh 3
      sphereMesh.position.y = -5 + floatCycle * 0.7 + (scrollRatio * 16);
      sphereMesh.rotation.y = time * 0.12;
      sphereMesh.rotation.z = time * 0.18;
      sphereCore.position.y = Math.sin(time * 2.5) * 0.3;

      // Let point lights orbit subtly for luxury bloom reflection play
      goldLight.position.x = 18 * Math.cos(time * 0.4);
      goldLight.position.z = 18 * Math.sin(time * 0.4) - 10;

      cyanLight.position.x = -18 * Math.sin(time * 0.5);
      cyanLight.position.z = 18 * Math.cos(time * 0.5) - 20;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    // --- 7. Event Resizing ---
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // --- 8. Cleanup Logic ---
    return () => {
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      // Dispose materials & geometries to secure zero leaks
      terrainGeo.dispose();
      terrainMat.dispose();
      wireframeMat.dispose();
      particleGeo.dispose();
      pMaterial.dispose();
      capsuleGeo.dispose();
      capsuleMat.dispose();
      innerWireframeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ringOrbitGeo.dispose();
      ringOrbitMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      sphereCoreGeo.dispose();
      sphereCoreMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 w-full h-full z-0 bg-white pointer-events-none"
    />
  );
}
