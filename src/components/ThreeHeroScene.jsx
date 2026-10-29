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
function NaturalStone({ themeSettings }) {
  const mainRockRef = useRef();
  const fragRockRef = useRef();

  // Create organic rocky geometries
  const { mainGeo, fragGeo } = useMemo(() => {
    // Main Boulder: Tilted, fractured natural monolith
    const geo = new THREE.IcosahedronGeometry(1.22, 6);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);

      // Multi-scale harmonic displacement for realistic rock crags
      const macroNoise =
        Math.sin(v.x * 2.2 + v.y * 1.6) * 0.22 +
        Math.cos(v.y * 2.8 + v.z * 1.9) * 0.18 +
        Math.sin(v.z * 3.4 + v.x * 2.5) * 0.12;

      const microCrags =
        Math.sin(v.x * 6.5 + v.y * 5.2) * 0.05 +
        Math.cos(v.y * 7.8 + v.z * 6.1) * 0.04;

      // Asymmetric sheared facets (sharp fracture on lower-left & bottom)
      const shear = v.y < -0.4 && v.x < 0.2 ? 0.88 : 1.04;
      const verticalTaper = 1.0 + v.y * 0.12;

      v.multiplyScalar(1 + macroNoise + microCrags);
      v.x *= 1.05 * verticalTaper;
      v.y *= 1.25 * shear;
      v.z *= 0.95;

      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();

    // Detached lower fragment (broken shard floating below)
    const fGeo = new THREE.DodecahedronGeometry(0.55, 3);
    const fPos = fGeo.attributes.position;
    const fv = new THREE.Vector3();

    for (let i = 0; i < fPos.count; i++) {
      fv.fromBufferAttribute(fPos, i);
      const fNoise =
        Math.sin(fv.x * 4.2 + fv.y * 3.1) * 0.16 +
        Math.cos(fv.z * 4.8 + fv.x * 3.5) * 0.12;
      fv.multiplyScalar(1 + fNoise);
      fv.y *= 1.25;
      fPos.setXYZ(i, fv.x, fv.y, fv.z);
    }
    fGeo.computeVertexNormals();

    return { mainGeo: geo, fragGeo: fGeo };
  }, []);

  // Generate theme-coordinated tactile rock textures
  const { diffuseTex, bumpTex } = useMemo(() => {
    return generateRockTextures(
      themeSettings.rockBase || '#9E9885',
      themeSettings.rockCrevice || '#3E3930',
      themeSettings.rockMoss || '#667055'
    );
  }, [themeSettings.rockBase, themeSettings.rockCrevice, themeSettings.rockMoss]);

  return (
    <group>
      {/* Main Weathered Monolith */}
      <mesh
        ref={mainRockRef}
        geometry={mainGeo}
        position={[0.08, 0.22, 0]}
        rotation={[0.15, -0.2, 0.12]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={diffuseTex}
          bumpMap={bumpTex}
          bumpScale={0.08}
          roughness={themeSettings.rockRoughness || 0.92}
          metalness={0.08}
        />
      </mesh>

      {/* Floating Detached Rock Fragment below */}
      <mesh
        ref={fragRockRef}
        geometry={fragGeo}
        position={[-0.08, -1.75, 0.22]}
        rotation={[-0.25, 0.35, -0.18]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={diffuseTex}
          bumpMap={bumpTex}
          bumpScale={0.07}
          roughness={themeSettings.rockRoughness || 0.92}
          metalness={0.08}
        />
      </mesh>
    </group>
  );
}

// Translucent Muted Olive-Green Glass Ribbons + Interlocking Metallic Loop
function GlassRibbonSculpture({ themeSettings }) {
  const glassRibbonRef = useRef();
  const bronzeLoopRef = useRef();

  const { ribbonGeo, bronzeGeo } = useMemo(() => {
    // Primary Luscious Translucent Glass Ribbon wrapping through and around the rock
    // Points carefully composed to match the sweeping loops in the reference image
    const ribbonPoints = [
      new THREE.Vector3(-1.65, -0.25, 0.65), // Swoops out towards the left headline
      new THREE.Vector3(-1.25, 1.15, 0.55),  // Curves up left shoulder
      new THREE.Vector3(0.15, 1.72, 0.1),    // Arches over the stone summit
      new THREE.Vector3(1.35, 1.25, -0.35),  // Dives down behind right shoulder
      new THREE.Vector3(1.55, 0.15, 0.45),   // Emerges on front right
      new THREE.Vector3(0.65, -0.45, 0.95),  // Sweeps sensually across the waist in front of rock
      new THREE.Vector3(-0.55, -0.95, 0.65), // Dives under the front
      new THREE.Vector3(-1.25, -1.05, -0.35),// Loops under left flank
      new THREE.Vector3(-1.35, 0.35, -0.55), // Behind left
      new THREE.Vector3(-0.25, 0.95, 0.85),  // Crosses high in front
      new THREE.Vector3(0.95, 0.25, -0.65),  // Behind right
      new THREE.Vector3(0.15, -1.15, 0.45),  // Under base
      new THREE.Vector3(-1.05, -0.85, 0.75)  // Connects back to origin
    ];

    const ribbonCurve = new THREE.CatmullRomCurve3(ribbonPoints, true, 'centripetal', 0.5);
    // Radius 0.23: thick, voluptuous, convincingly volumetric glass tube
    const rGeo = new THREE.TubeGeometry(ribbonCurve, 220, 0.23, 32, true);

    // Secondary Polished Smoked Bronze / Chrome Metallic Loop (Lower-Right Flank)
    const bronzePoints = [
      new THREE.Vector3(0.65, 0.45, 0.35),
      new THREE.Vector3(1.48, -0.15, 0.25),
      new THREE.Vector3(1.15, -1.15, -0.25),
      new THREE.Vector3(0.35, -0.85, 0.65),
      new THREE.Vector3(0.05, -0.35, 0.15)
    ];
    const bronzeCurve = new THREE.CatmullRomCurve3(bronzePoints, true, 'chordal', 0.5);
    const bGeo = new THREE.TubeGeometry(bronzeCurve, 100, 0.15, 24, true);

    return { ribbonGeo: rGeo, bronzeGeo: bGeo };
  }, []);

  return (
    <group>
      {/* Primary Translucent Muted Olive Glass Ribbon */}
      <mesh ref={glassRibbonRef} geometry={ribbonGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={themeSettings.glassColor || '#748858'}
          roughness={themeSettings.glassRoughness || 0.08}
          transmission={themeSettings.glassTransmission || 0.92}
          thickness={themeSettings.glassThickness || 2.2}
          ior={themeSettings.glassIor || 1.54}
          attenuationColor={themeSettings.glassAttenuation || '#4A5B36'}
          attenuationDistance={1.6}
          transparent={true}
          opacity={0.94}
          clearcoat={1.0}
          clearcoatRoughness={0.06}
          reflectivity={0.95}
          specularIntensity={1.0}
        />
      </mesh>

      {/* Interlocking Polished Smoked Metallic Ring (Reflective Accent) */}
      <mesh ref={bronzeLoopRef} geometry={bronzeGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color={themeSettings.metallicColor || '#786E5E'}
          roughness={themeSettings.metallicRoughness || 0.18}
          metalness={themeSettings.metallicMetalness || 0.96}
        />
      </mesh>
    </group>
  );
}

// Floating Faceted Glass Shards & Gemstones
function FloatingGemShards({ themeSettings }) {
  const shardsGroupRef = useRef();

  // Composed crystal shard placements matching the reference image
  const shardConfigs = useMemo(() => {
    return [
      {
        pos: [-1.75, 1.85, 0.75],
        rot: [0.4, 0.2, 0.6],
        scale: [0.26, 0.42, 0.24],
        rotSpeed: [0.008, 0.014, 0.006]
      },
      {
        pos: [1.45, 1.95, -0.45],
        rot: [-0.3, 0.5, 0.2],
        scale: [0.22, 0.36, 0.22],
        rotSpeed: [-0.01, 0.012, 0.008]
      },
      {
        pos: [1.95, -1.15, 0.85],
        rot: [0.5, -0.4, 0.3],
        scale: [0.24, 0.34, 0.2],
        rotSpeed: [0.012, -0.01, 0.015]
      },
      {
        pos: [1.35, -1.55, 1.05],
        rot: [-0.2, 0.3, -0.5],
        scale: [0.18, 0.28, 0.18],
        rotSpeed: [-0.008, 0.015, -0.01]
      },
      {
        pos: [-1.85, -1.35, 0.55],
        rot: [0.6, 0.1, -0.3],
        scale: [0.2, 0.3, 0.18],
        rotSpeed: [0.01, 0.008, -0.012]
      },
      {
        pos: [-1.95, 0.35, 0.55],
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
        mesh.rotation.x += cfg.rotSpeed[0];
        mesh.rotation.y += cfg.rotSpeed[1];
        mesh.rotation.z += cfg.rotSpeed[2];
        mesh.position.y = cfg.pos[1] + Math.sin(t * 1.1 + i * 1.4) * 0.07;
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
          {/* Faceted polyhedral crystal geometry */}
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color={themeSettings.shardColor || '#8FA272'}
            roughness={0.06}
            transmission={0.88}
            thickness={1.4}
            ior={1.62}
            transparent={true}
            opacity={0.92}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            flatShading={true} // Crisp angular facets catch distinct specular sparkles!
          />
        </mesh>
      ))}
    </group>
  );
}

// Delicate Orbital Path Lines with Sparkle Diamond Ticks
function FineOrbitalLines({ themeSettings }) {
  const { orbit1Geo, orbit2Geo, sparkles } = useMemo(() => {
    // Large inclined orbital ellipse looping through the center
    const curve1 = new THREE.EllipseCurve(0, 0, 2.75, 1.75, 0, 2 * Math.PI, false, 0);
    const pts1 = curve1.getPoints(120);
    const g1 = new THREE.BufferGeometry().setFromPoints(pts1);

    // Opposing inclined orbital ellipse
    const curve2 = new THREE.EllipseCurve(0, 0, 3.05, 1.95, 0, 2 * Math.PI, false, 0);
    const pts2 = curve2.getPoints(120);
    const g2 = new THREE.BufferGeometry().setFromPoints(pts2);

    // Sparkle diamond points placed at strategic orbital positions
    const sp = [
      [-1.8, 1.2, 0.4],
      [2.2, 0.8, -0.3],
      [-1.5, -1.4, 0.2],
      [1.7, -1.6, 0.6],
      [0.2, 2.1, 0.1]
    ];

    return { orbit1Geo: g1, orbit2Geo: g2, sparkles: sp };
  }, []);

  return (
    <group>
      {/* Primary Tilted Orbital Ring */}
      <line geometry={orbit1Geo} rotation={[Math.PI / 2.7, 0.22, -0.32]}>
        <lineBasicMaterial
          color={themeSettings.orbitalColor || '#8F9F76'}
          transparent={true}
          opacity={0.32}
        />
      </line>

      {/* Secondary Tilted Orbital Ring */}
      <line geometry={orbit2Geo} rotation={[Math.PI / 2.2, -0.36, 0.38]}>
        <lineBasicMaterial
          color={themeSettings.orbitalColor || '#8F9F76'}
          transparent={true}
          opacity={0.2}
        />
      </line>

      {/* Delicate Sparkle Diamond Stars */}
      {sparkles.map((pos, idx) => (
        <mesh key={idx} position={pos} scale={0.035}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color={themeSettings.shardColor || '#8FA272'}
            transparent={true}
            opacity={0.65}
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

// Main Interactive Sculpture Group with Pointer Parallax & Subtle Floating
function SculptureComposition({ themeSettings, reducedMotion }) {
  const groupRef = useRef();
  const { mouse } = useThree();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      // Gentle, serene floating oscillation (breathing movement)
      const floatY = Math.sin(t * 0.7) * 0.06;
      const floatX = Math.cos(t * 0.5) * 0.03;
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, floatY, 0.05);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, floatX, 0.05);

      // Smooth pointer parallax tilt
      const targetRotY = mouse.x * 0.28 + Math.sin(t * 0.18) * 0.05;
      const targetRotX = -mouse.y * 0.22;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.04);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.04);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]} scale={1.22}>
      <NaturalStone themeSettings={themeSettings} />
      <GlassRibbonSculpture themeSettings={themeSettings} />
      <FloatingGemShards themeSettings={themeSettings} />
      <FineOrbitalLines themeSettings={themeSettings} />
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
          {/* Main Stone */}
          <path
            d="M210 220 Q 310 140, 390 200 T 430 380 T 260 430 T 180 320 Z"
            fill={threeSettings.rockBase || '#9E9885'}
            stroke={threeSettings.rockCrevice || '#3E3930'}
            strokeWidth="3"
            opacity="0.9"
          />
          {/* Lower Stone Fragment */}
          <path
            d="M270 470 L 320 450 L 340 500 L 290 520 Z"
            fill={threeSettings.rockBase || '#9E9885'}
            stroke={threeSettings.rockCrevice || '#3E3930'}
            strokeWidth="2"
            opacity="0.85"
          />
          {/* Sweeping Glass Ribbon Loop */}
          <path
            d="M150 290 C 170 160, 430 150, 440 290 C 450 430, 140 420, 160 270"
            stroke={threeSettings.glassColor || '#748858'}
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
          {/* Floating Gems */}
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
        {/* Procedural HDR Studio Environment for Glass Refraction & Reflection */}
        <StudioEnvironment />

        {/* Ambient Illumination */}
        <ambientLight intensity={threeSettings.ambientIntensity || 0.85} color={threeSettings.lightFill || '#CCD5C4'} />

        {/* Key Studio Light */}
        <directionalLight
          position={[4.5, 5.5, 4.0]}
          intensity={2.0}
          color={threeSettings.lightKey || '#FFF8EA'}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0001}
        />

        {/* Soft Side Rim Light */}
        <directionalLight
          position={[-4.5, -2.5, -3.0]}
          intensity={1.2}
          color={threeSettings.glassColor || '#748858'}
        />

        {/* Specular Glint Light for Cylindrical Ribbon Highlights */}
        <pointLight position={[0.2, 2.0, 2.8]} intensity={1.8} color="#FFFFFF" distance={7} />

        {/* Metallic Loop Accent Light */}
        <pointLight position={[2.0, -0.6, 2.2]} intensity={1.2} color="#FFF2DF" distance={6} />

        {/* Sculpture Composition */}
        <SculptureComposition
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
