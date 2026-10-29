import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useTheme } from '../context/ThemeContext';

// Helper to generate procedural natural rock textures (diffuse + bump map)
function generateRockTextures(baseColor, creviceColor, mossColor) {
  const size = 512;
  const diffuseCanvas = document.createElement('canvas');
  diffuseCanvas.width = size;
  diffuseCanvas.height = size;
  const dCtx = diffuseCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  // Fill base
  dCtx.fillStyle = baseColor;
  dCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  const dImg = dCtx.getImageData(0, 0, size, size);
  const bImg = bCtx.getImageData(0, 0, size, size);
  const dData = dImg.data;
  const bData = bImg.data;

  const parseHex = (hex) => {
    const c = new THREE.Color(hex);
    return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)];
  };

  const [br, bg, bb] = parseHex(baseColor);
  const [cr, cg, cb] = parseHex(creviceColor);
  const [mr, mg, mb] = parseHex(mossColor);

  // Multi-frequency deterministic pseudo-noise for mineral pores, crags & moss
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;

      const n1 = Math.sin(x * 0.04 + y * 0.02) * Math.cos(y * 0.035 - x * 0.02);
      const n2 = Math.sin(x * 0.12 - y * 0.08) * Math.sin(y * 0.15 + x * 0.05);
      const n3 = Math.sin(x * 0.35 + y * 0.28) * 0.5 + 0.5;

      const totalNoise = n1 * 0.5 + n2 * 0.3 + (Math.random() - 0.5) * 0.2;

      // Crevices & cavities
      const creviceFactor = Math.max(0, -totalNoise * 1.6);
      // Moss growth in subtle pockets
      const mossFactor = Math.max(0, n1 * n2 * 1.8);

      // Diffuse color blending
      let r = br * (1 - creviceFactor) + cr * creviceFactor;
      let g = bg * (1 - creviceFactor) + cg * creviceFactor;
      let b = bb * (1 - creviceFactor) + cb * creviceFactor;

      r = r * (1 - mossFactor) + mr * mossFactor;
      g = g * (1 - mossFactor) + mg * mossFactor;
      b = b * (1 - mossFactor) + mb * mossFactor;

      // Fine mineral grain
      const grain = (n3 - 0.5) * 18;
      dData[idx] = Math.min(255, Math.max(0, r + grain));
      dData[idx + 1] = Math.min(255, Math.max(0, g + grain));
      dData[idx + 2] = Math.min(255, Math.max(0, b + grain));
      dData[idx + 3] = 255;

      // Bump map (height)
      const height = Math.round(128 + totalNoise * 70 + grain * 1.5);
      bData[idx] = height;
      bData[idx + 1] = height;
      bData[idx + 2] = height;
      bData[idx + 3] = 255;
    }
  }

  dCtx.putImageData(dImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const diffuseTex = new THREE.CanvasTexture(diffuseCanvas);
  diffuseTex.wrapS = THREE.RepeatWrapping;
  diffuseTex.wrapT = THREE.RepeatWrapping;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;

  return { diffuseTex, bumpTex };
}

// Procedural organic weathered rock with secondary detached fragment
function NaturalStone({ themeSettings, scrollRotation = 0, portalProgress = 0 }) {
  const mainRockRef = useRef();
  const fragRockRef = useRef();

  const { rockGeometry, fragmentGeometry } = useMemo(() => {
    // Main monolithic boulder
    const geom = new THREE.DodecahedronGeometry(1.35, 4);
    const pos = geom.attributes.position;
    const v = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);

      const d1 = Math.sin(v.x * 2.2 + v.y * 1.8) * Math.cos(v.z * 2.4);
      const d2 = Math.sin(v.x * 5.1 - v.z * 4.3) * 0.22;
      const d3 = Math.cos(v.y * 6.2 + v.x * 3.5) * 0.12;

      let r = 1.0 + d1 * 0.28 + d2 + d3;
      if (v.y > 0.4) r *= 0.88 + Math.sin(v.x * 3) * 0.1;
      if (v.y < -0.3) r *= 1.15;

      v.multiplyScalar(r);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geom.computeVertexNormals();

    // Detached secondary rock fragment
    const fragGeom = new THREE.DodecahedronGeometry(0.48, 2);
    const fPos = fragGeom.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      v.fromBufferAttribute(fPos, i);
      const d = Math.sin(v.x * 3.5 + v.y * 3) * 0.2;
      v.multiplyScalar(1.0 + d);
      fPos.setXYZ(i, v.x, v.y, v.z);
    }
    fragGeom.computeVertexNormals();

    return { rockGeometry: geom, fragmentGeometry: fragGeom };
  }, []);

  const textures = useMemo(() => {
    return generateRockTextures(
      themeSettings.rockBase || '#9E9885',
      themeSettings.rockCrevice || '#3E3930',
      themeSettings.rockMoss || '#667055'
    );
  }, [themeSettings.rockBase, themeSettings.rockCrevice, themeSettings.rockMoss]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mainRockRef.current) {
      // In portal transition, boulder parts and rotates as visitor enters
      mainRockRef.current.rotation.y = 0.25 + t * 0.028 + scrollRotation * 0.4 + portalProgress * 1.5;
      mainRockRef.current.rotation.x = -0.15 + Math.sin(t * 0.4) * 0.02 + portalProgress * 0.3;
      // Slight backward recession as ribbons expand
      mainRockRef.current.position.z = -portalProgress * 1.2;
    }
    if (fragRockRef.current) {
      // Small fragment drifts further outward during portal dive
      fragRockRef.current.position.y = -1.55 - portalProgress * 1.8 + Math.sin(t * 0.8 + 1.2) * 0.05;
      fragRockRef.current.position.x = 0.2 + portalProgress * 1.5;
      fragRockRef.current.rotation.y = t * 0.04 + scrollRotation * 0.6;
    }
  });

  return (
    <group position={[0.15, -0.05, 0]}>
      {/* Primary Weathered Boulder */}
      <mesh
        ref={mainRockRef}
        geometry={rockGeometry}
        position={[0, 0, 0]}
        rotation={[-0.15, 0.25, 0.08]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={textures.diffuseTex}
          bumpMap={textures.bumpTex}
          bumpScale={0.16}
          roughness={themeSettings.rockRoughness ?? 0.92}
          metalness={0.05}
          flatShading={false}
          transparent={portalProgress > 0.5}
          opacity={Math.max(0, 1 - (portalProgress - 0.5) * 2.2)}
        />
      </mesh>

      {/* Detached lower rock chunk */}
      <mesh
        ref={fragRockRef}
        geometry={fragmentGeometry}
        position={[0.2, -1.55, 0.4]}
        rotation={[0.3, -0.4, 0.2]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={textures.diffuseTex}
          bumpMap={textures.bumpTex}
          bumpScale={0.14}
          roughness={themeSettings.rockRoughness ?? 0.9}
          metalness={0.05}
          transparent={portalProgress > 0.5}
          opacity={Math.max(0, 1 - (portalProgress - 0.5) * 2.2)}
        />
      </mesh>
    </group>
  );
}

// Volumetric Glass Ribbon + Secondary Metallic Ring
function GlassRibbonSculpture({ themeSettings, scrollRotation = 0, portalProgress = 0 }) {
  const glassMeshRef = useRef();
  const bronzeMeshRef = useRef();

  const { ribbonGeometry, bronzeGeometry } = useMemo(() => {
    // Sweeping translucent helical ribbon wrapping around the stone
    const curvePoints = [
      new THREE.Vector3(-1.85, 0.95, 0.7),
      new THREE.Vector3(-0.95, 1.85, -0.2),
      new THREE.Vector3(0.75, 1.95, -0.85),
      new THREE.Vector3(1.75, 1.15, -0.55),
      new THREE.Vector3(1.95, -0.15, 0.45),
      new THREE.Vector3(1.15, -1.25, 1.15),
      new THREE.Vector3(-0.25, -1.45, 0.95),
      new THREE.Vector3(-1.45, -0.85, 0.45),
      new THREE.Vector3(-1.75, 0.25, 0.65),
      new THREE.Vector3(-0.75, 0.65, 1.15),
      new THREE.Vector3(0.55, 0.35, 1.35),
      new THREE.Vector3(1.45, -0.35, 0.95)
    ];

    const spline = new THREE.CatmullRomCurve3(curvePoints, false, 'centripetal', 0.5);
    const geom = new THREE.TubeGeometry(spline, 180, 0.175, 28, false);

    // Secondary interlocking metallic ring
    const bronzeCurvePoints = [
      new THREE.Vector3(1.35, -0.75, 0.4),
      new THREE.Vector3(1.85, -0.15, 0.95),
      new THREE.Vector3(1.95, 0.65, 0.2),
      new THREE.Vector3(1.35, 0.95, -0.75),
      new THREE.Vector3(0.65, 0.45, -1.15),
      new THREE.Vector3(0.55, -0.45, -0.75),
      new THREE.Vector3(0.85, -0.95, -0.1)
    ];

    const bronzeSpline = new THREE.CatmullRomCurve3(bronzeCurvePoints, true, 'centripetal', 0.5);
    const bGeom = new THREE.TubeGeometry(bronzeSpline, 90, 0.125, 24, true);

    return { ribbonGeometry: geom, bronzeGeometry: bGeom };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (glassMeshRef.current) {
      // Dynamic acceleration during portal crossing
      const portalSpin = portalProgress * 2.8;
      glassMeshRef.current.rotation.y = Math.sin(t * 0.12) * 0.18 + t * 0.045 + scrollRotation * 0.8 + portalSpin;
      glassMeshRef.current.rotation.x = Math.cos(t * 0.15) * 0.08 + portalProgress * 0.5;
      glassMeshRef.current.rotation.z = Math.sin(t * 0.09) * 0.04 + portalProgress * 0.4;
      // Expands aperture outward as camera flies through
      const ribbonScale = 1.0 + portalProgress * 1.8;
      glassMeshRef.current.scale.set(ribbonScale, ribbonScale, ribbonScale);
    }
    if (bronzeMeshRef.current) {
      bronzeMeshRef.current.rotation.y = -t * 0.035 - scrollRotation * 0.6 - portalProgress * 2.0;
      bronzeMeshRef.current.rotation.x = Math.sin(t * 0.18) * 0.06;
      const bronzeScale = 1.0 + portalProgress * 1.5;
      bronzeMeshRef.current.scale.set(bronzeScale, bronzeScale, bronzeScale);
    }
  });

  return (
    <group position={[0.1, 0, 0]}>
      {/* Translucent Thick Glass Ribbon */}
      <mesh
        ref={glassMeshRef}
        geometry={ribbonGeometry}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={themeSettings.glassColor || '#748858'}
          attenuationColor={themeSettings.glassAttenuation || '#4A5B36'}
          attenuationDistance={1.4}
          roughness={themeSettings.glassRoughness ?? 0.08}
          transmission={themeSettings.glassTransmission ?? 0.92}
          thickness={themeSettings.glassThickness ?? 2.2}
          ior={themeSettings.glassIor ?? 1.54}
          specularIntensity={1.0}
          specularColor="#FFFFFF"
          clearcoat={1.0}
          clearcoatRoughness={0.06}
          transparent={true}
          opacity={Math.max(0.15, 0.96 - portalProgress * 0.7)}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* High-Reflectance Metallic Accent Ring */}
      <mesh
        ref={bronzeMeshRef}
        geometry={bronzeGeometry}
        position={[0.2, -0.1, -0.2]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={themeSettings.metallicColor || '#786E5E'}
          roughness={themeSettings.metallicRoughness ?? 0.18}
          metalness={themeSettings.metallicMetalness ?? 0.96}
          envMapIntensity={1.8}
          transparent={portalProgress > 0.4}
          opacity={Math.max(0, 1 - (portalProgress - 0.4) * 2)}
        />
      </mesh>
    </group>
  );
}

// Floating Gem Crystal Fragments with Distinct Faceted Shading & Drifting
function FloatingGemShards({ themeSettings, scrollRotation = 0, portalProgress = 0 }) {
  const shardsGroupRef = useRef();

  const shardConfigs = useMemo(() => {
    return [
      {
        pos: [-0.95, 1.85, 0.85],
        driftDir: [-1.2, 1.0, 0.8],
        rot: [0.4, 0.6, 0.2],
        scale: [0.22, 0.38, 0.22],
        rotSpeed: [0.015, 0.02, -0.01]
      },
      {
        pos: [1.75, 1.45, -0.65],
        driftDir: [1.4, 0.8, -0.4],
        rot: [-0.3, 0.8, 0.5],
        scale: [0.24, 0.34, 0.2],
        rotSpeed: [0.012, -0.01, 0.015]
      },
      {
        pos: [1.35, -1.55, 1.05],
        driftDir: [1.1, -1.2, 0.9],
        rot: [-0.2, 0.3, -0.5],
        scale: [0.18, 0.28, 0.18],
        rotSpeed: [-0.008, 0.015, -0.01]
      },
      {
        pos: [-1.85, -1.35, 0.55],
        driftDir: [-1.5, -0.9, 0.6],
        rot: [0.6, 0.1, -0.3],
        scale: [0.2, 0.3, 0.18],
        rotSpeed: [0.01, 0.008, -0.012]
      },
      {
        pos: [-1.95, 0.35, 0.55],
        driftDir: [-1.4, 0.2, 0.7],
        rot: [0.2, -0.5, 0.4],
        scale: [0.16, 0.25, 0.16],
        rotSpeed: [0.006, -0.012, 0.008]
      }
    ];
  }, []);

  useFrame((state) => {
    if (!shardsGroupRef.current) return;
    const t = state.clock.getElapsedTime();

    shardsGroupRef.current.children.forEach((mesh, i) => {
      const cfg = shardConfigs[i];
      if (cfg) {
        mesh.rotation.x += cfg.rotSpeed[0] * (1 + portalProgress * 3);
        mesh.rotation.y += (cfg.rotSpeed[1] + scrollRotation * 0.02) * (1 + portalProgress * 3);
        mesh.rotation.z += cfg.rotSpeed[2];
        // Drifting away from core in portal mode
        const drift = portalProgress * 2.5;
        mesh.position.x = cfg.pos[0] + cfg.driftDir[0] * drift + Math.cos(t * 0.8 + i * 1.1) * 0.03;
        mesh.position.y = cfg.pos[1] + cfg.driftDir[1] * drift + Math.sin(t * 1.1 + i * 1.4) * 0.07;
        mesh.position.z = cfg.pos[2] + cfg.driftDir[2] * drift;
      }
    });
  });

  return (
    <group ref={shardsGroupRef}>
      {shardConfigs.map((cfg, idx) => (
        <mesh
          key={idx}
          position={cfg.pos}
          rotation={cfg.rot}
          scale={cfg.scale}
          castShadow
        >
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color={themeSettings.shardColor || '#8FA272'}
            roughness={0.06}
            transmission={0.88}
            thickness={1.4}
            ior={1.62}
            transparent={true}
            opacity={Math.max(0.1, 0.92 - portalProgress * 0.6)}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            flatShading={true}
          />
        </mesh>
      ))}
    </group>
  );
}

// Delicate Orbital Path Lines with Sparkle Diamond Ticks
function FineOrbitalLines({ themeSettings, portalProgress = 0 }) {
  const { orbit1Geo, orbit2Geo, sparkles } = useMemo(() => {
    const curve1 = new THREE.EllipseCurve(0, 0, 2.75, 1.75, 0, 2 * Math.PI, false, 0);
    const pts1 = curve1.getPoints(120);
    const g1 = new THREE.BufferGeometry().setFromPoints(pts1);

    const curve2 = new THREE.EllipseCurve(0, 0, 3.05, 1.95, 0, 2 * Math.PI, false, 0);
    const pts2 = curve2.getPoints(120);
    const g2 = new THREE.BufferGeometry().setFromPoints(pts2);

    const sp = [
      [-1.8, 1.2, 0.4],
      [2.2, 0.8, -0.3],
      [-1.5, -1.4, 0.2],
      [1.7, -1.6, 0.6],
      [0.2, 2.1, 0.1]
    ];

    return { orbit1Geo: g1, orbit2Geo: g2, sparkles: sp };
  }, []);

  const scale = 1 + portalProgress * 2.2;

  return (
    <group scale={scale}>
      <line geometry={orbit1Geo} rotation={[Math.PI / 2.7, 0.22, -0.32]}>
        <lineBasicMaterial
          color={themeSettings.orbitalColor || '#8F9F76'}
          transparent={true}
          opacity={Math.max(0.05, 0.32 - portalProgress * 0.25)}
        />
      </line>

      <line geometry={orbit2Geo} rotation={[Math.PI / 2.2, -0.36, 0.38]}>
        <lineBasicMaterial
          color={themeSettings.orbitalColor || '#8F9F76'}
          transparent={true}
          opacity={Math.max(0.05, 0.2 - portalProgress * 0.15)}
        />
      </line>

      {sparkles.map((pos, idx) => (
        <mesh key={idx} position={pos} scale={0.035 * (1 + portalProgress * 2)}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color={themeSettings.shardColor || '#8FA272'}
            transparent={true}
            opacity={Math.max(0.1, 0.65 - portalProgress * 0.5)}
          />
        </mesh>
      ))}
    </group>
  );
}

// Procedural HDR Studio Lighting Room Environment
function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    pmremGenerator.compileEquirectangularShader();
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment()).texture;
    scene.environment = envTexture;

    return () => {
      pmremGenerator.dispose();
      envTexture.dispose();
    };
  }, [gl, scene]);

  return null;
}

// Dynamic Camera Controller providing seamless portal flight through sculpture
function PortalCameraController({ portalProgress = 0, reducedMotion = false }) {
  const { camera } = useThree();

  useFrame(() => {
    if (reducedMotion) return;
    // Base camera starts at [0, 0.15, 5.0]
    // During portal transition (0 to 1), camera glides forward through ribbons: z 5.0 -> 0.8
    const targetZ = THREE.MathUtils.lerp(5.0, 0.95, portalProgress);
    const targetY = THREE.MathUtils.lerp(0.15, 0.05, portalProgress);
    const targetX = THREE.MathUtils.lerp(0.0, 0.18, portalProgress);

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.08);
  });

  return null;
}

// Main Interactive Sculpture Group with Pointer Parallax & Subtle Floating
function SculptureComposition({ themeSettings, reducedMotion, scrollProgress = 0, portalProgress = 0 }) {
  const groupRef = useRef();
  const { mouse } = useThree();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      // Gentle floating oscillation
      const floatY = Math.sin(t * 0.7) * 0.06;
      const floatX = Math.cos(t * 0.5) * 0.03;
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, floatY, 0.05);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, floatX, 0.05);

      // Smooth pointer parallax tilt + slight scroll-induced attitude
      const targetRotY = mouse.x * 0.28 + Math.sin(t * 0.18) * 0.05 + scrollProgress * 1.2 + portalProgress * 0.8;
      const targetRotX = -mouse.y * 0.22 - scrollProgress * 0.4 - portalProgress * 0.25;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
    }
  });

  // Scale expansion during portal approach
  const scale = 1.22 + portalProgress * 1.4;

  return (
    <group ref={groupRef} position={[0, -0.05, 0]} scale={scale}>
      <NaturalStone themeSettings={themeSettings} scrollRotation={scrollProgress} portalProgress={portalProgress} />
      <GlassRibbonSculpture themeSettings={themeSettings} scrollRotation={scrollProgress} portalProgress={portalProgress} />
      <FloatingGemShards themeSettings={themeSettings} scrollRotation={scrollProgress} portalProgress={portalProgress} />
      <FineOrbitalLines themeSettings={themeSettings} portalProgress={portalProgress} />
    </group>
  );
}

export default function ThreeHeroScene({ portalProgress = 0 }) {
  const { themeData } = useTheme();
  const [hasWebGL, setHasWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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

    // Scroll listener for subtle 3D sculpture orientation reaction
    const handleScroll = () => {
      const maxScroll = window.innerHeight * 1.5;
      const current = Math.min(window.scrollY / maxScroll, 1.0);
      setScrollProgress(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      mq.removeEventListener('change', listener);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const threeSettings = themeData.colors.three;

  // Graceful Fallback if WebGL is unavailable
  if (!hasWebGL) {
    return (
      <div className="three-fallback-container" aria-label="3D Sculpture Graphic Fallback">
        <svg viewBox="0 0 600 600" className="three-fallback-svg" fill="none">
          <ellipse
            cx="300"
            cy="300"
            rx="230"
            ry="145"
            stroke={threeSettings.glassColor || '#748858'}
            strokeWidth="1.2"
            opacity="0.35"
            transform="rotate(-24 300 300)"
          />
          <path
            d="M210 220 Q 310 140, 390 200 T 430 380 T 260 430 T 180 320 Z"
            fill={threeSettings.rockBase || '#9E9885'}
            stroke={threeSettings.rockCrevice || '#3E3930'}
            strokeWidth="3"
            opacity="0.9"
          />
          <path
            d="M270 470 L 320 450 L 340 500 L 290 520 Z"
            fill={threeSettings.rockBase || '#9E9885'}
            stroke={threeSettings.rockCrevice || '#3E3930'}
            strokeWidth="2"
            opacity="0.85"
          />
          <path
            d="M150 290 C 170 160, 430 150, 440 290 C 450 430, 140 420, 160 270"
            stroke={threeSettings.glassColor || '#748858'}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
          <polygon points="170,150 195,175 165,190 145,160" fill={threeSettings.shardColor || '#8FA272'} opacity="0.85" />
          <polygon points="430,370 455,395 420,415 400,385" fill={threeSettings.shardColor || '#8FA272'} opacity="0.85" />
        </svg>
      </div>
    );
  }

  return (
    <div className="three-canvas-wrapper" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.15, 5.0], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
        shadows
      >
        <StudioEnvironment />
        <PortalCameraController portalProgress={portalProgress} reducedMotion={reducedMotion} />

        <ambientLight intensity={threeSettings.ambientIntensity || 0.85} color={threeSettings.lightFill || '#CCD5C4'} />
        <directionalLight
          position={[4.5, 5.5, 4.0]}
          intensity={2.0 + portalProgress * 1.5}
          color={threeSettings.lightKey || '#FFF8EA'}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0001}
        />
        <directionalLight
          position={[-4.5, -2.5, -3.0]}
          intensity={1.2 + portalProgress}
          color={threeSettings.glassColor || '#748858'}
        />
        <pointLight position={[0.2, 2.0, 2.8]} intensity={1.8 + portalProgress * 2} color="#FFFFFF" distance={7} />
        <pointLight position={[2.0, -0.6, 2.2]} intensity={1.2} color="#FFF2DF" distance={6} />

        <SculptureComposition
          themeSettings={threeSettings}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
          portalProgress={portalProgress}
        />
      </Canvas>

      <div
        className="floating-3d-badge"
        style={{
          opacity: Math.max(0, 1 - portalProgress * 2.5),
          transform: `translate(${portalProgress * 40}px, -${portalProgress * 30}px) scale(${1 - portalProgress * 0.4})`
        }}
      >
        <span className="badge-text">CREATIVE DEVELOPER</span>
        <span className="badge-plus">+</span>
      </div>
    </div>
  );
}
