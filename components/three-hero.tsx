"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function StarField() {
  const geometry = useMemo(() => {
    const points = new Float32Array(420 * 3);
    for (let index = 0; index < 420; index += 1) {
      const seed = index + 1;
      points[index * 3] = Math.sin(seed * 12.9898) * 7;
      points[index * 3 + 1] = Math.cos(seed * 78.233) * 4.2;
      points[index * 3 + 2] = Math.sin(seed * 3.17) * 4;
    }
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(points, 3));
    return result;
  }, []);
  return <points geometry={geometry}><pointsMaterial color="#a49aff" size={0.023} sizeAttenuation transparent opacity={0.72} depthWrite={false}/></points>;
}

function OrbitalCore() {
  const core = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.12;
      core.current.rotation.x = THREE.MathUtils.lerp(core.current.rotation.x, state.pointer.y * 0.15, 0.025);
    }
    if (rings.current) {
      rings.current.rotation.z += delta * 0.055;
      rings.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
  });
  return (
    <group position={[-2.65, 0.02, -1.1]}>
      <Float speed={1.15} rotationIntensity={0.16} floatIntensity={0.22}>
        <group ref={core}>
          <mesh><icosahedronGeometry args={[1.14, 2]}/><meshStandardMaterial color="#8676ff" wireframe emissive="#5747e9" emissiveIntensity={0.72} transparent opacity={0.68}/></mesh>
          <mesh><icosahedronGeometry args={[0.82, 1]}/><meshPhysicalMaterial color="#9d8eff" metalness={0.72} roughness={0.18} transmission={0.2} thickness={0.8} transparent opacity={0.3} emissive="#5949d7" emissiveIntensity={0.18}/></mesh>
          <mesh><sphereGeometry args={[0.2, 28, 28]}/><meshBasicMaterial color="#d6d0ff"/></mesh>
        </group>
      </Float>
      <group ref={rings}>
        <mesh rotation={[0.92, 0.25, 0.18]}><torusGeometry args={[1.62, 0.012, 8, 140]}/><meshBasicMaterial color="#79d8ed" transparent opacity={0.68}/></mesh>
        <mesh rotation={[0.28, 1.08, 0.4]}><torusGeometry args={[1.88, 0.009, 8, 140]}/><meshBasicMaterial color="#a99aff" transparent opacity={0.48}/></mesh>
        <mesh rotation={[1.42, 0.1, 0.8]}><torusGeometry args={[1.34, 0.008, 8, 140]}/><meshBasicMaterial color="#b9b0ff" transparent opacity={0.34}/></mesh>
        <mesh position={[1.62, 0.05, 0]}><sphereGeometry args={[0.075, 18, 18]}/><meshBasicMaterial color="#78e2ed"/></mesh>
        <mesh position={[-1.84, 0.12, 0]}><sphereGeometry args={[0.055, 18, 18]}/><meshBasicMaterial color="#a99aff"/></mesh>
      </group>
      <Sparkles count={34} scale={4.7} size={2} speed={0.2} color="#a99aff"/>
    </group>
  );
}

export function ThreeHero() {
  return (
    <div className="three-hero" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 8], fov: 48 }} dpr={[1, 1.2]} gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}>
        <ambientLight intensity={0.72}/>
        <pointLight position={[-2, 2, 3]} color="#8a72ff" intensity={7}/>
        <pointLight position={[-4, -2, 1]} color="#59cce6" intensity={3.5}/>
        <Suspense fallback={null}><StarField/><OrbitalCore/></Suspense>
      </Canvas>
    </div>
  );
}
