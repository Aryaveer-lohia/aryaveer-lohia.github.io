import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

// Procedural organic displaced boulder
function WeatheredBoulder({ themeSettings }) {
  const meshRef = useRef();

  // Create organic rocky geometry with procedural surface perturbation
  const geometry = useMemo(() => {
    const geo = new THREE.DodecahedronGeometry(1.2, 5);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();

    // Deterministic pseudo-noise for rock crags
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const noise =
        Math.sin(v.x * 2.8 + v.y * 1.5) * 0.14 +
        Math.cos(v.y * 3.2 + v.z * 2.1) * 0.12 +
        Math.sin(v.z * 4.0 + v.x * 3.1) * 0.08;
      
      // Asymmetric erosion
      const flattening = v.y > 0.4 ? 0.92 : 1.05;
      v.multiplyScalar(1 + noise).multiply(new THREE.Vector3(1.15, flattening, 0.95));
      pos.setXYZ(i, v.x, v.y, v.z);
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color={themeSettings.rockColor}
        roughness={themeSettings.rockRoughness || 0.88}
        metalness={0.12}
        flatShading={false}
      />
    </mesh>
  );
}

// Looping translucent glass ribbon wrapping around the stone
function GlassRibbon({ themeSettings }) {
  const ribbonRef = useRef();
  const chromeRef = useRef();

  // Closed 3D Catmull-Rom spline looping dynamically through & around the boulder
  const { ribbonGeo, chromeGeo } = useMemo(() => {
    const points = [
      new THREE.Vector3(-1.45, -0.5, 0.6),
      new THREE.Vector3(-1.1, 1.25, 0.5),
      new THREE.Vector3(0.5, 1.5, -0.4),
      new THREE.Vector3(1.4, 0.3, 0.7),
      new THREE.Vector3(0.8, -1.1, 0.5),
      new THREE.Vector3(-0.4, -1.2, -0.6),
      new THREE.Vector3(-1.3, 0.2, -0.5),
      new THREE.Vector3(-0.1, 0.9, 0.9),
      new THREE.Vector3(1.15, -0.4, -0.7),
      new THREE.Vector3(0.2, -0.9, 0.4)
    ];

    const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal', 0.5);
    const rGeo = new THREE.TubeGeometry(curve, 180, 0.22, 28, true);

    // Inner chrome/metallic accent loop
    const chromePoints = [
      new THREE.Vector3(0.8, 0.9, 0.4),
      new THREE.Vector3(1.5, -0.2, 0.2),
      new THREE.Vector3(0.9, -1.2, -0.3),
      new THREE.Vector3(0.1, -0.6, 0.8)
    ];
    const chromeCurve = new THREE.CatmullRomCurve3(chromePoints, false, 'chordal');
    const cGeo = new THREE.TubeGeometry(chromeCurve, 80, 0.14, 20, false);

    return { ribbonGeo: rGeo, chromeGeo: cGeo };
  }, []);

  return (
    <group>
      {/* Primary Translucent Glass Ribbon */}
      <mesh ref={ribbonRef} geometry={ribbonGeo}>
        <meshPhysicalMaterial
          color={themeSettings.ribbonColor}
          roughness={themeSettings.ribbonRoughness || 0.12}
          transmission={themeSettings.ribbonTransmission || 0.88}
          thickness={themeSettings.ribbonThickness || 1.3}
          ior={themeSettings.ribbonIor || 1.52}
          transparent={true}
          opacity={0.92}
          reflectivity={0.9}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Chrome Accent Arc */}
      <mesh ref={chromeRef} geometry={chromeGeo}>
        <meshStandardMaterial
          color="#D4C8B8"
          roughness={0.15}
          metalness={0.95}
        />
      </mesh>
    </group>
  );
}

// Orbiting crystal shards & floating gemstones
function FloatingCrystals({ themeSettings }) {
  const shardsRef = useRef([]);

  const shards = useMemo(() => {
    return [
      { pos: [-1.8, 1.6, 0.7], scale: 0.24, rotSpeed: [0.01, 0.02, 0.015], shape: 'octa' },
      { pos: [1.9, 1.4, -0.8], scale: 0.28, rotSpeed: [-0.015, 0.01, 0.02], shape: 'tetra' },
      { pos: [-1.9, -1.2, 0.5], scale: 0.22, rotSpeed: [0.02, -0.01, 0.01], shape: 'octa' },
      { pos: [1.8, -1.4, 0.9], scale: 0.26, rotSpeed: [-0.01, -0.02, 0.01], shape: 'octa' },
      { pos: [-0.6, 2.1, -0.5], scale: 0.18, rotSpeed: [0.015, 0.015, -0.01], shape: 'tetra' },
      { pos: [1.4, 1.9, 0.6], scale: 0.2, rotSpeed: [0.01, -0.015, 0.02], shape: 'octa' }
    ];
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    shardsRef.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.rotation.x += shards[i].rotSpeed[0];
        mesh.rotation.y += shards[i].rotSpeed[1];
        mesh.rotation.z += shards[i].rotSpeed[2];
        mesh.position.y = shards[i].pos[1] + Math.sin(t * 1.2 + i * 1.5) * 0.12;
      }
    });
  });

  return (
    <group>
      {shards.map((item, idx) => (
        <mesh
          key={idx}
          ref={(el) => (shardsRef.current[idx] = el)}
          position={item.pos}
          scale={item.scale}
        >
          {item.shape === 'octa' ? (
            <octahedronGeometry args={[1, 0]} />
          ) : (
            <tetrahedronGeometry args={[1, 0]} />
          )}
          <meshPhysicalMaterial
            color={themeSettings.shardColor}
            roughness={0.1}
            transmission={0.82}
            thickness={1.1}
            ior={1.6}
            transparent={true}
            opacity={0.88}
            clearcoat={1.0}
          />
        </mesh>
      ))}
    </group>
  );
}

// Delicate orbital path lines with crosshair markings
function OrbitalPaths({ themeSettings }) {
  const lineGeo1 = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, 2.6, 1.6, 0, 2 * Math.PI, false, 0);
    const pts = curve.getPoints(90);
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  const lineGeo2 = useMemo(() => {
    const curve = new THREE.EllipseCurve(0, 0, 2.9, 1.8, 0, 2 * Math.PI, false, 0);
    const pts = curve.getPoints(90);
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  return (
    <group>
      {/* Primary tilted orbital ring */}
      <line geometry={lineGeo1} rotation={[Math.PI / 2.7, 0.25, -0.3]}>
        <lineBasicMaterial
          color={themeSettings.ribbonColor}
          transparent={true}
          opacity={0.28}
        />
      </line>

      {/* Secondary orbital ring */}
      <line geometry={lineGeo2} rotation={[Math.PI / 2.3, -0.35, 0.4]}>
        <lineBasicMaterial
          color={themeSettings.shardColor}
          transparent={true}
          opacity={0.18}
        />
      </line>
    </group>
  );
}

// Main interactive 3D sculpture group with pointer parallax
function InteractiveSculpture({ themeSettings, reducedMotion }) {
  const groupRef = useRef();
  const { mouse } = useThree();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      // Gentle floating oscillation
      const floatY = Math.sin(t * 0.9) * 0.08;
      const floatX = Math.cos(t * 0.6) * 0.04;
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, floatY, 0.05);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, floatX, 0.05);

      // Smooth pointer parallax tilt
      const targetRotY = mouse.x * 0.32 + Math.sin(t * 0.25) * 0.08;
      const targetRotX = -mouse.y * 0.25;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.04);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.04);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.15}>
      <WeatheredBoulder themeSettings={themeSettings} />
      <GlassRibbon themeSettings={themeSettings} />
      <FloatingCrystals themeSettings={themeSettings} />
      <OrbitalPaths themeSettings={themeSettings} />
    </group>
  );
}

export default function ThreeHeroScene() {
  const { themeData } = useTheme();
  const [hasWebGL, setHasWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch (e) {
      setHasWebGL(false);
    }

    // Check reduced motion preference
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const listener = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const threeSettings = themeData.colors.three;

  // Graceful Fallback if WebGL is unavailable
  if (!hasWebGL) {
    return (
      <div className="three-fallback-container" aria-label="3D Sculpture Graphic">
        <svg viewBox="0 0 600 600" className="three-fallback-svg" fill="none">
          <ellipse cx="300" cy="300" rx="220" ry="140" stroke={threeSettings.ribbonColor} strokeWidth="1" opacity="0.3" transform="rotate(-25 300 300)" />
          <path
            d="M200 240 Q 300 150, 390 220 T 420 370 T 270 420 T 190 320 Z"
            fill={threeSettings.rockColor}
            stroke={threeSettings.shardColor}
            strokeWidth="3"
            opacity="0.85"
          />
          <path
            d="M170 300 C 180 180, 420 170, 430 310 C 440 420, 160 410, 180 290"
            stroke={threeSettings.ribbonColor}
            strokeWidth="24"
            strokeLinecap="round"
            fill="none"
            opacity="0.75"
          />
          <polygon points="180,160 200,185 170,195 155,170" fill={threeSettings.shardColor} opacity="0.8" />
          <polygon points="420,380 445,405 410,420 395,395" fill={threeSettings.shardColor} opacity="0.8" />
        </svg>
      </div>
    );
  }

  return (
    <div className="three-canvas-wrapper" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.2, 5.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={threeSettings.ambientIntensity || 0.85} color={threeSettings.lightFill} />
        
        {/* Key Light */}
        <directionalLight
          position={[4, 5, 4]}
          intensity={1.8}
          color={threeSettings.lightKey}
          castShadow
        />
        
        {/* Soft Rim Light */}
        <directionalLight
          position={[-4, -3, -3]}
          intensity={1.2}
          color={threeSettings.ribbonColor}
        />

        {/* Specular Glint Point Light */}
        <pointLight position={[0, 2, 2.5]} intensity={1.5} color="#FFFFFF" distance={8} />

        <InteractiveSculpture
          themeSettings={threeSettings}
          reducedMotion={reducedMotion}
        />
      </Canvas>

      {/* Floating Pill Tag pinned to 3D center */}
      <div className="floating-3d-badge">
        <span className="badge-text">CREATIVE DEVELOPER</span>
        <span className="badge-plus">+</span>
      </div>
    </div>
  );
}
