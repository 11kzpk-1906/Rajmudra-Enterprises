"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function SignalMesh() {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uTime: { value: 0 }, uPointer: { value: new THREE.Vector2(0, 0) } },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      uniform float uTime;
      uniform vec2 uPointer;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv - 0.5;
        float ring = abs(length(p) - (0.22 + 0.025 * sin(uTime * 0.35 + atan(p.y,p.x) * 3.0)));
        float line = smoothstep(0.006, 0.0, ring);
        float orbit = smoothstep(0.002, 0.0, abs(p.y - 0.18 * sin(p.x * 5.0 + uTime * 0.22)));
        float fade = 1.0 - smoothstep(0.2, 0.72, length(p));
        vec3 red = vec3(0.78, 0.22, 0.18);
        vec3 warm = vec3(0.72, 0.67, 0.59);
        vec3 color = mix(warm, red, 0.5 + 0.5 * sin(uTime * 0.16));
        float alpha = (line * 0.34 + orbit * 0.10) * fade;
        gl_FragColor = vec4(color, alpha);
      }
    `,
  }), []);
  useFrame((state) => {
    if (mesh.current) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
      material.uniforms.uPointer.value.set(state.pointer.x, state.pointer.y);
      mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.08) * 0.04;
    }
  });
  return <mesh ref={mesh} material={material} scale={[3.2, 3.2, 1]}><planeGeometry args={[1, 1, 1, 1]} /></mesh>;
}

export function CinematicField() {
  return <div className="webgl-field" aria-hidden="true"><Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 2.5], fov: 50 }} gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}><SignalMesh /></Canvas></div>;
}
