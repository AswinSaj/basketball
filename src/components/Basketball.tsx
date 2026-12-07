import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneSlideIndex, PRODUCT_DESIGNS } from "../types";

// Shader definition for the procedural pebbled basketball with glowing green seams
const BasketballShader = {
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec2 vUv;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vPosition = position;
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec2 vUv;

    uniform vec3 uKeyLightPos;
    uniform vec3 uFillLightPos;
    uniform float uTime;
    uniform vec3 uColor;
    uniform sampler2D uTextTex;

    // Procedural noise for tiny textured leather pebbles
    float pebbleValue(vec3 p) {
      vec3 st = p * 190.0;
      vec3 ip = floor(st);
      vec3 fp = fract(st) - 0.5;
      
      float d = length(fp);
      float bump = smoothstep(0.44, 0.12, d);
      
      // Muted randomized height variations
      float rHash = fract(sin(dot(ip, vec3(127.1, 311.7, 74.7))) * 43758.5453);
      bump *= (0.75 + 0.25 * rHash);
      
      return bump;
    }

    void main() {
      // Local position represents normals on a perfect sphere
      vec3 sphereNormal = normalize(vPosition);
      
      // Calculate basketball channel seam curves
      float w = 0.015; // Width of the recessed track
      
      // 1. Horizontal Equator Seam
      float deq = abs(sphereNormal.y);
      
      // 2. Vertical Meridian Seam
      float dmer = abs(sphereNormal.x);
      
      // 3 & 4. Side Loops via cylinder intersections
      // Center (c) and radius (r) define classic symmetric curves
      float c = 1.25;
      float r = 1.0;
      float dc1 = abs(length(vec2(sphereNormal.x, sphereNormal.z - c)) - r);
      float dc2 = abs(length(vec2(sphereNormal.x, sphereNormal.z + c)) - r);
      
      // Minimum distance to any channel seam
      float seamDist = min(deq, min(dmer, min(dc1, dc2)));
      
      // Generate masks for render layers
      float seamOuterMask = smoothstep(w + 0.014, w - 0.005, seamDist); // recessed groove shadow
      float seamInnerMask = smoothstep(w + 0.002, w - 0.002, seamDist); // bright neon stripe center
      
      // High-resolution Normal perturbation from procedural pebbles
      float eps = 0.0015;
      float h = pebbleValue(sphereNormal);
      float hX = pebbleValue(sphereNormal + vec3(eps, 0.0, 0.0));
      float hY = pebbleValue(sphereNormal + vec3(0.0, eps, 0.0));
      float hZ = pebbleValue(sphereNormal + vec3(0.0, 0.0, eps));
      
      vec3 grad = vec3(hX - h, hY - h, hZ - h) / eps;
      grad -= dot(grad, sphereNormal) * sphereNormal; // project to local tangent plane
      
      // Compute final lighting normals
      vec3 pNormal = normalize(vNormal - 0.32 * grad * (1.0 - seamOuterMask));
      
      // Solid materials setup
      float noisePattern = fract(sin(dot(floor(sphereNormal * 80.0), vec3(12.9898, 78.233, 45.164))) * 43758.5453);
      vec3 leatherColor = vec3(0.07, 0.07, 0.07) + vec3(0.012) * noisePattern; // Extremely dark charcoal/black leather
      
      vec3 neonGreen = uColor; // Hyper glowing dynamic uColor matching the active theme
      
      // Composite base colors
      vec3 baseColor = mix(leatherColor, vec3(0.012, 0.012, 0.012), seamOuterMask); // dark background groove
      baseColor = mix(baseColor, neonGreen, seamInnerMask);
      
      // Sample the embedded brand name on the front face of the ball (around vUv.x ~ 0.5, vUv.y ~ 0.5)
      float uMin = 0.35;
      float uMax = 0.65;
      float vMin = 0.40;
      float vMax = 0.60;
      
      vec4 textCol = vec4(0.0);
      if (vUv.x >= uMin && vUv.x <= uMax && vUv.y >= vMin && vUv.y <= vMax) {
        vec2 textUv = vec2((vUv.x - uMin) / (uMax - uMin), (vUv.y - vMin) / (vMax - vMin));
        textCol = texture2D(uTextTex, textUv);
      }
      
      // If we sampled text pixels, blend them onto the baseColor leather
      if (textCol.a > 0.05) {
        baseColor = mix(baseColor, textCol.rgb * 1.5, textCol.a * 0.95);
      }
      
      // Lighting formulation (Blinn-Phong)
      vec3 viewDir = normalize(vec3(0.0, 0.0, 5.0) - vPosition);
      
      // Key light - Warm-white bright spot (top-right-front)
      vec3 keyDir = normalize(uKeyLightPos);
      float diff1 = max(dot(pNormal, keyDir), 0.0);
      vec3 halfDir = normalize(keyDir + viewDir);
      float spec1 = pow(max(dot(pNormal, halfDir), 0.0), 38.0) * 0.78;
      
      // Fill light - Soft dark green / ice-blue fill (bottom-left-back)
      vec3 fillDir = normalize(uFillLightPos);
      float diff2 = max(dot(pNormal, fillDir), 0.0);
      
      // Rim lighting to outline the sphere silhouette
      float rimGlow = pow(1.0 - max(dot(pNormal, viewDir), 0.0), 3.8);
      
      // Assemble shaders
      vec3 lightResult = vec3(0.12) * baseColor; // ambient fill
      lightResult += diff1 * vec3(1.0, 0.98, 0.96) * baseColor; // primary light
      lightResult += spec1 * vec3(1.0) * (1.0 - seamOuterMask); // leather luster
      lightResult += diff2 * vec3(0.08, 0.16, 0.12) * baseColor; // secondary bounce
      lightResult += rimGlow * uColor * 0.4; // backlights boundary using dynamic theme color
      
      // Emissive output for neon channels
      lightResult += seamInnerMask * neonGreen * 1.8;
      
      gl_FragColor = vec4(lightResult, 1.0);
    }
  `
};

// Helper function to dynamically draw the high-fidelity vector brand label on a canvas-based 3D Texture
const createBallTextTexture = (text: string, colorHex: string) => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 1024, 512);

  // High-tech sidebar bracket borders
  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 14;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(130, 140);
  ctx.lineTo(70, 140);
  ctx.lineTo(70, 372);
  ctx.lineTo(130, 372);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(894, 140);
  ctx.lineTo(954, 140);
  ctx.lineTo(954, 372);
  ctx.lineTo(894, 372);
  ctx.stroke();

  // Precise typographic branding layout
  ctx.font = "italic 900 135px 'Inter', sans-serif";
  ctx.fillStyle = colorHex;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Glowing drop shadows
  ctx.shadowColor = colorHex;
  ctx.shadowBlur = 30;
  ctx.fillText(text, 512, 256);

  // Secondary fine-print tech specifications label
  ctx.shadowBlur = 0;
  ctx.font = "bold 26px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
  ctx.textAlign = "center";
  ctx.fillText("PRO-COUPE SERIES • EDITION 2026", 512, 350);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  return texture;
};

interface BallMeshProps {
  activeSlide: SceneSlideIndex;
  containerWidth: number;
  designIndex: number;
}

const BasketballMesh: React.FC<BallMeshProps> = ({ activeSlide, containerWidth, designIndex }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  
  // Drag rotation tracking states
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const dragRotation = useRef<THREE.Euler>(new THREE.Euler(0.2, 2.5, 0)); // Start rotated slightly to show texture beautifully
  
  // Interpolation targets for slides
  const targetPos = useRef<[number, number, number]>([0, 0, 0]);
  const targetScale = useRef<number>(1.5);
  const targetRot = useRef<[number, number, number]>([0.2, 2.5, 0]);
  
  // Auto hover / floating counters
  const hoverCounter = useRef(0);
  const elapsedTime = useRef(0);

  // Initialize Uniforms structure in persistent useRef
  const uniforms = useRef({
    uTime: { value: 0 },
    uKeyLightPos: { value: new THREE.Vector3(5, 5, 4) },
    uFillLightPos: { value: new THREE.Vector3(-4, -3, -1) },
    uColor: { value: new THREE.Color("#34C759") },
    uTextTex: { value: new THREE.Texture() }
  });

  const activeDesign = PRODUCT_DESIGNS[designIndex] || PRODUCT_DESIGNS[0];

  useEffect(() => {
    if (activeDesign) {
      uniforms.current.uColor.value.set(activeDesign.color);
      const textTexture = createBallTextTexture(activeDesign.name, activeDesign.color);
      if (textTexture) {
        uniforms.current.uTextTex.value = textTexture;
        uniforms.current.uTextTex.value.needsUpdate = true;
      }
    }
  }, [designIndex]);

  useEffect(() => {
    // Handle responsive layouts
    const isMobile = containerWidth < 768;
    const isTablet = containerWidth >= 768 && containerWidth < 1024;

    switch (activeSlide) {
      case 0: // Hero slide: Center
        if (isMobile) {
          targetPos.current = [0, 0.05, 0];
          targetScale.current = 0.6;
        } else if (isTablet) {
          targetPos.current = [0, 0.0, 0];
          targetScale.current = 0.8;
        } else {
          targetPos.current = [0, -0.05, 0];
          targetScale.current = 1.0;
        }
        targetRot.current = [0.2, 2.3, 0.1];
        break;
      case 1: // Elite Control: shifted right
        if (isMobile) {
          targetPos.current = [0, -0.85, 0];
          targetScale.current = 1.1;
        } else if (isTablet) {
          targetPos.current = [1.0, -0.1, 0];
          targetScale.current = 1.4;
        } else {
          targetPos.current = [1.75, -0.05, 0];
          targetScale.current = 1.65;
        }
        targetRot.current = [0.4, 3.8, -0.4];
        break;
      case 2: // Perfect Flight: shifted left
        if (isMobile) {
          targetPos.current = [0, -0.85, 0];
          targetScale.current = 1.1;
        } else if (isTablet) {
          targetPos.current = [-1.0, -0.1, 0];
          targetScale.current = 1.4;
        } else {
          targetPos.current = [-1.75, -0.05, 0];
          targetScale.current = 1.65;
        }
        targetRot.current = [-0.3, 1.2, 0.5];
        break;
    }
  }, [activeSlide, containerWidth]);

  // Drag listeners
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !meshRef.current) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;
      
      dragRotation.current.y += deltaX * 0.007;
      dragRotation.current.x += deltaY * 0.007;
      
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const canvasElement = document.getElementById("canvas-3d-wrapper");
    if (canvasElement) {
      canvasElement.addEventListener("mousedown", handleMouseDown);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      if (canvasElement) {
        canvasElement.removeEventListener("mousedown", handleMouseDown);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // 1. Time updates for shader uniform using custom delta-based elapsedTime accumulation
    elapsedTime.current += delta;
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = elapsedTime.current;
    }

    // 2. Linear Interpolation (Lerp) for super smooth cinematic slide transitions
    const lerpSpeed = 0.08;
    
    // 3. Hover Floating floating effect: gentle sinusoidal curve with 2.8s period and reduced hover amplitude (approx 10-15px equivalent displacement)
    hoverCounter.current += delta * 2.2;
    const hoverOffset = Math.sin(hoverCounter.current) * 0.022;

    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetPos.current[0], lerpSpeed);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetPos.current[1] + hoverOffset, lerpSpeed);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetPos.current[2], lerpSpeed);

    meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale.current, lerpSpeed);
    meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScale.current, lerpSpeed);
    meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, targetScale.current, lerpSpeed);

    // 4. Update rotations combining slide-positions, drag states, and a subtle continuous glide spin
    if (!isDragging.current) {
      // Auto revolve slightly if user is idle
      dragRotation.current.y += delta * 0.04;
      
      // Lerp back rotation toward the slide design configuration
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRot.current[0] + Math.sin(hoverCounter.current * 0.5) * 0.04, lerpSpeed);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRot.current[1] + dragRotation.current.y * 0.2, lerpSpeed);
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, targetRot.current[2], lerpSpeed);
    } else {
      // Directly track user's hand spin
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, dragRotation.current.x, 0.25);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, dragRotation.current.y, 0.25);
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <sphereGeometry args={[1, 128, 128]} />
      <shaderMaterial
        ref={shaderRef}
        vertexShader={BasketballShader.vertexShader}
        fragmentShader={BasketballShader.fragmentShader}
        uniforms={uniforms.current}
      />
    </mesh>
  );
};

interface BasketBallProps {
  activeSlide: SceneSlideIndex;
  designIndex: number;
}

export const BasketballScene: React.FC<BasketBallProps> = ({ activeSlide, designIndex }) => {
  const [containerWidth, setContainerWidth] = React.useState<number>(1200);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Set initial width
    setContainerWidth(containerRef.current.clientWidth);

    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    
    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      id="canvas-3d-wrapper"
      ref={containerRef}
      className="absolute inset-0 z-20 w-full h-full cursor-grab active:cursor-grabbing select-none outline-none overflow-hidden"
    >
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.2} castShadow />
        <BasketballMesh activeSlide={activeSlide} containerWidth={containerWidth} designIndex={designIndex} />
      </Canvas>
    </div>
  );
};
