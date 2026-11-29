'use client';

/* Three.js uniforms are intentionally mutable: R3F and the shader read them
   every frame outside React's render cycle. The React Compiler lint rule
   cannot model that interop, so it is scoped off for this scene only. */
/* eslint-disable react-hooks/immutability */

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uScroll;
  uniform float uHover;
  uniform vec2 uPointer;
  uniform vec2 uResolution;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv) {
    float screenAspect = uResolution.x / max(uResolution.y, 1.0);
    float textureAspect = 16.0 / 9.0;

    if (screenAspect > textureAspect) {
      uv.y = (uv.y - 0.5) * (textureAspect / screenAspect) + 0.5;
    } else {
      uv.x = (uv.x - 0.5) * (screenAspect / textureAspect) + 0.5;
    }

    return uv;
  }

  void main() {
    vec2 uv = coverUv(vUv);

    float time = uTime;
    uv.y += uScroll * 0.09;
    uv += vec2(
      sin(time * 0.14 + uv.y * 5.2) * 0.0025,
      cos(time * 0.11 + uv.x * 4.4) * 0.0025
    );

    float distanceToPointer = distance(
      uv * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0),
      uPointer * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0)
    );

    float ripple = sin(distanceToPointer * 34.0 - time * 2.1);
    uv += normalize(uv - uPointer + 0.0001) *
      ripple * 0.01 * uHover * exp(-distanceToPointer * 4.5);

    float aberration = 0.0012 + 0.0035 * uHover;
    float r = texture2D(uTexture, uv + vec2(aberration, 0.0)).r;
    float g = texture2D(uTexture, uv).g;
    float b = texture2D(uTexture, uv - vec2(aberration, 0.0)).b;
    vec3 color = vec3(r, g, b);

    vec3 deep = vec3(0.012, 0.016, 0.028);
    vec3 teal = vec3(0.02, 0.09, 0.1);
    color = mix(color, mix(deep, teal, smoothstep(0.15, 0.95, vUv.y)), 0.2);

    float vignette = smoothstep(0.28, 0.92, distance(vUv, vec2(0.52, 0.48)));
    color *= 1.0 - vignette * 0.58;

    float scan = sin(vUv.y * uResolution.y * 1.15) * 0.004;
    color += scan;

    gl_FragColor = vec4(color, 1.0);
  }
`;

type HeroUniforms = {
  uTexture: { value: THREE.Texture };
  uTime: { value: number };
  uScroll: { value: number };
  uHover: { value: number };
  uPointer: { value: THREE.Vector2 };
  uResolution: { value: THREE.Vector2 };
};

function Scene() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointerTarget = useRef(new THREE.Vector2(0.5, 0.5));
  const pointer = useRef(new THREE.Vector2(0.5, 0.5));
  const scrollTarget = useRef(0);
  const scroll = useRef(0);

  const { viewport, size } = useThree();

  const uniforms = useMemo<HeroUniforms>(
    () => ({
      uTexture: {
        value: new THREE.DataTexture(
          new Uint8Array([8, 10, 18, 255]),
          1,
          1,
          THREE.RGBAFormat,
        ),
      },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uHover: { value: 0.55 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(1, 1) },
    }),
    [],
  );

  useEffect(() => {
    const fallback = uniforms.uTexture.value;
    fallback.needsUpdate = true;

    const video = document.createElement('video');
    video.src = window.matchMedia('(max-width: 767px)').matches
      ? '/media/hero-loop-mobile.mp4'
      : '/media/hero-loop.mp4';
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.crossOrigin = 'anonymous';

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;

    let disposed = false;

    const play = () => {
      if (disposed) return;
      void video.play().catch(() => {
        // Autoplay refused: the poster remains visible behind the canvas.
      });
    };

    video.addEventListener('canplay', () => {
      uniforms.uTexture.value = texture;
      if (materialRef.current) materialRef.current.needsUpdate = true;
      play();
    });

    video.addEventListener('loadeddata', () => {
      uniforms.uTexture.value = texture;
      if (materialRef.current) materialRef.current.needsUpdate = true;
    });

    video.load();

    const onVisibility = () => {
      if (document.hidden) video.pause();
      else play();
    };

    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disposed = true;
      document.removeEventListener('visibilitychange', onVisibility);
      video.pause();
      video.removeAttribute('src');
      video.load();
      texture.dispose();
    };
  }, [uniforms]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointerTarget.current.set(
        event.clientX / window.innerWidth,
        1 - event.clientY / window.innerHeight,
      );
    };

    const onScroll = () => {
      scrollTarget.current = Math.min(
        window.scrollY / Math.max(window.innerHeight, 1),
        1.4,
      );
    };

    onScroll();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const material = materialRef.current;
    if (!material) return;

    const safeDelta = Math.min(delta, 0.05);

    pointer.current.lerp(pointerTarget.current, 1 - Math.exp(-safeDelta * 3.5));
    scroll.current +=
      (scrollTarget.current - scroll.current) * (1 - Math.exp(-safeDelta * 4));

    uniforms.uTime.value += safeDelta;
    uniforms.uPointer.value.copy(pointer.current);
    uniforms.uScroll.value = scroll.current;
    uniforms.uResolution.value.set(size.width, size.height);
    uniforms.uHover.value +=
      (0.9 - uniforms.uHover.value) * (1 - Math.exp(-safeDelta * 2));
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl: renderer }) => {
        renderer.setClearAlpha(0);
      }}
      style={{ background: 'transparent' }}
      aria-hidden="true"
    >
      <Scene />
    </Canvas>
  );
}
