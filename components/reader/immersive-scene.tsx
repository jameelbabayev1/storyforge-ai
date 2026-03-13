"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { ImmersiveScene as ImmersiveSceneType } from "@/types";

interface ImmersiveSceneProps {
  scene: ImmersiveSceneType;
}

type SceneConfig = {
  bgColor: number;
  fogColor: number;
  fogDensity: number;
  particleColor: number;
  particleCount: number;
  particleSize: number;
  particleSpeed: number;
  ambientIntensity: number;
  lightColor: number;
  lightIntensity: number;
};

const SCENE_CONFIGS: Record<ImmersiveSceneType, SceneConfig> = {
  forest: {
    bgColor: 0x050e06,
    fogColor: 0x0a1a0c,
    fogDensity: 0.015,
    particleColor: 0x4ade80,
    particleCount: 600,
    particleSize: 1.2,
    particleSpeed: 0.003,
    ambientIntensity: 0.3,
    lightColor: 0x86efac,
    lightIntensity: 0.8,
  },
  rain: {
    bgColor: 0x060a10,
    fogColor: 0x0a1020,
    fogDensity: 0.02,
    particleColor: 0x93c5fd,
    particleCount: 2000,
    particleSize: 0.6,
    particleSpeed: 0.025,
    ambientIntensity: 0.2,
    lightColor: 0xbfdbfe,
    lightIntensity: 0.6,
  },
  space: {
    bgColor: 0x000005,
    fogColor: 0x000010,
    fogDensity: 0.002,
    particleColor: 0xffffff,
    particleCount: 3000,
    particleSize: 0.8,
    particleSpeed: 0.0005,
    ambientIntensity: 0.1,
    lightColor: 0xc4b5fd,
    lightIntensity: 1.2,
  },
  night_city: {
    bgColor: 0x05020f,
    fogColor: 0x100520,
    fogDensity: 0.01,
    particleColor: 0xf59e0b,
    particleCount: 800,
    particleSize: 1.5,
    particleSpeed: 0.001,
    ambientIntensity: 0.4,
    lightColor: 0xfde68a,
    lightIntensity: 1.0,
  },
  horror: {
    bgColor: 0x050002,
    fogColor: 0x0f0005,
    fogDensity: 0.025,
    particleColor: 0xef4444,
    particleCount: 300,
    particleSize: 1.0,
    particleSpeed: 0.002,
    ambientIntensity: 0.15,
    lightColor: 0xfca5a5,
    lightIntensity: 0.5,
  },
  ocean: {
    bgColor: 0x020a0f,
    fogColor: 0x051520,
    fogDensity: 0.012,
    particleColor: 0x22d3ee,
    particleCount: 1000,
    particleSize: 1.0,
    particleSpeed: 0.004,
    ambientIntensity: 0.25,
    lightColor: 0xa5f3fc,
    lightIntensity: 0.9,
  },
  desert: {
    bgColor: 0x0f0802,
    fogColor: 0x1a1005,
    fogDensity: 0.008,
    particleColor: 0xfbbf24,
    particleCount: 400,
    particleSize: 0.8,
    particleSpeed: 0.006,
    ambientIntensity: 0.35,
    lightColor: 0xfde68a,
    lightIntensity: 1.1,
  },
  default: {
    bgColor: 0x05050f,
    fogColor: 0x0a0a20,
    fogDensity: 0.01,
    particleColor: 0xa78bfa,
    particleCount: 500,
    particleSize: 1.0,
    particleSpeed: 0.002,
    ambientIntensity: 0.25,
    lightColor: 0xc4b5fd,
    lightIntensity: 0.8,
  },
};

export function ImmersiveScene({ scene }: ImmersiveSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const animFrameRef = useRef<number>(0);
  const configRef = useRef<SceneConfig>(SCENE_CONFIGS[scene]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const config = SCENE_CONFIGS[scene];
    configRef.current = config;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    rendererRef.current = renderer;

    // Scene
    const threeScene = new THREE.Scene();
    threeScene.background = new THREE.Color(config.bgColor);
    threeScene.fog = new THREE.FogExp2(config.fogColor, config.fogDensity);
    sceneRef.current = threeScene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 50);
    cameraRef.current = camera;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, config.ambientIntensity);
    threeScene.add(ambientLight);

    const pointLight = new THREE.PointLight(config.lightColor, config.lightIntensity, 200);
    pointLight.position.set(20, 30, 30);
    threeScene.add(pointLight);

    const pointLight2 = new THREE.PointLight(config.lightColor, config.lightIntensity * 0.5, 150);
    pointLight2.position.set(-30, -20, 20);
    threeScene.add(pointLight2);

    // Particles
    const positions = new Float32Array(config.particleCount * 3);
    for (let i = 0; i < config.particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: config.particleColor,
      size: config.particleSize,
      transparent: true,
      opacity: scene === "rain" ? 0.6 : 0.5,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    threeScene.add(particles);
    particlesRef.current = particles;

    // Animation loop
    let time = 0;
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      time += 0.001;

      const speed = configRef.current.particleSpeed;

      if (scene === "rain") {
        // Rain falls down
        const pos = geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < config.particleCount; i++) {
          pos.array[i * 3 + 1] -= speed * 30;
          if (pos.array[i * 3 + 1] < -100) {
            pos.array[i * 3 + 1] = 100;
          }
        }
        pos.needsUpdate = true;
      } else if (scene === "space") {
        // Slow rotation
        particles.rotation.x = time * 0.1;
        particles.rotation.y = time * 0.05;
      } else {
        // Gentle float
        particles.rotation.y = time * speed * 30;
        particles.rotation.x = Math.sin(time * 0.3) * 0.05;
      }

      // Subtle camera movement
      camera.position.x = Math.sin(time * 0.2) * 2;
      camera.position.y = Math.cos(time * 0.15) * 1.5;
      camera.lookAt(0, 0, 0);

      // Pulsing light for horror
      if (scene === "horror") {
        pointLight.intensity =
          config.lightIntensity * (0.7 + Math.sin(time * 3) * 0.3);
      }

      renderer.render(threeScene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [scene]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
