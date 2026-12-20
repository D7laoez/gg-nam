"use client";

import {Canvas,useFrame} from "@react-three/fiber";
import {Float,Sparkles,Stars} from "@react-three/drei";
import {Suspense,useMemo,useRef} from "react";
import * as THREE from "three";

function ParticleField(){
 const geometry=useMemo(()=>{
  const positions=new Float32Array(620*3);
  for(let i=0;i<620;i++){
   const seed=i+1;
   positions[i*3]=Math.sin(seed*12.9898)*8.5;
   positions[i*3+1]=Math.cos(seed*78.233)*5.1;
   positions[i*3+2]=Math.sin(seed*3.17)*5;
  }
  const result=new THREE.BufferGeometry();
  result.setAttribute("position",new THREE.BufferAttribute(positions,3));
  return result;
 },[]);
 return <points geometry={geometry}><pointsMaterial color="#a99aff" size={0.022} sizeAttenuation transparent opacity={0.66} depthWrite={false}/></points>;
}

function Crystal(){
 const group=useRef<THREE.Group>(null);
 const orbit=useRef<THREE.Group>(null);
 useFrame((state,delta)=>{
  if(group.current){
   group.current.rotation.y+=delta*.14;
   group.current.rotation.x=THREE.MathUtils.lerp(group.current.rotation.x,state.pointer.y*.18,.025);
   group.current.position.y=Math.sin(state.clock.elapsedTime*.5)*.12;
  }
  if(orbit.current){orbit.current.rotation.z+=delta*.045;orbit.current.rotation.x=Math.sin(state.clock.elapsedTime*.18)*.14;}
 });
 return <group position={[-2.2,.05,-1.1]}>
  <Float speed={1} rotationIntensity={.18} floatIntensity={.25}>
   <group ref={group}>
    <mesh><icosahedronGeometry args={[1.25,2]}/><meshPhysicalMaterial color="#8474ff" metalness={.55} roughness={.14} transmission={.25} thickness={1.2} transparent opacity={.52} emissive="#6752f8" emissiveIntensity={.42}/></mesh>
    <mesh><icosahedronGeometry args={[1.31,2]}/><meshBasicMaterial color="#afa3ff" wireframe transparent opacity={.38}/></mesh>
    <mesh><octahedronGeometry args={[.42,1]}/><meshBasicMaterial color="#e0dcff" wireframe/></mesh>
   </group>
  </Float>
  <group ref={orbit}>
   <mesh rotation={[.8,.2,.25]}><torusGeometry args={[1.72,.012,8,170]}/><meshBasicMaterial color="#70dce9" transparent opacity={.76}/></mesh>
   <mesh rotation={[.25,1.1,.5]}><torusGeometry args={[2.02,.01,8,170]}/><meshBasicMaterial color="#a99aff" transparent opacity={.5}/></mesh>
   <mesh rotation={[1.3,.1,.7]}><torusGeometry args={[1.43,.008,8,170]}/><meshBasicMaterial color="#9d91ff" transparent opacity={.34}/></mesh>
   <mesh position={[1.71,0,0]}><sphereGeometry args={[.075,20,20]}/><meshBasicMaterial color="#76e4ee"/></mesh>
   <mesh position={[-2.02,.1,0]}><sphereGeometry args={[.06,20,20]}/><meshBasicMaterial color="#b09fff"/></mesh>
  </group>
  <Sparkles count={55} scale={5.2} size={2.1} speed={.2} color="#b6aaff"/>
 </group>;
}

function FloatingPanels(){
 const group=useRef<THREE.Group>(null);
 useFrame((state)=>{
  if(group.current)group.current.rotation.y=Math.sin(state.clock.elapsedTime*.12)*.08+state.pointer.x*.08;
 });
 return <group ref={group} position={[2.55,.1,-1.6]}>
  <Float speed={.7} rotationIntensity={.11} floatIntensity={.18}>
   <mesh position={[0,.7,0]} rotation={[.18,-.25,.12]}><boxGeometry args={[1.42,1.03,.08]}/><meshPhysicalMaterial color="#172b42" metalness={.7} roughness={.24} transparent opacity={.75} emissive="#164d64" emissiveIntensity={.25}/></mesh>
   <mesh position={[0,.7,.052]} rotation={[.18,-.25,.12]}><planeGeometry args={[1.23,.83]}/><meshBasicMaterial color="#1a2442" transparent opacity={.45}/></mesh>
   <mesh position={[0,-.52,.05]} rotation={[.18,-.25,.12]}><boxGeometry args={[1.14,.54,.06]}/><meshPhysicalMaterial color="#31285e" metalness={.55} roughness={.26} transparent opacity={.84} emissive="#5744be" emissiveIntensity={.28}/></mesh>
   <mesh position={[.55,-.48,.1]}><sphereGeometry args={[.15,24,24]}/><meshBasicMaterial color="#72d9e7"/></mesh>
  </Float>
 </group>;
}

export function ThreeHero(){
 return <div className="three-hero" aria-hidden="true">
  <Canvas camera={{position:[0,0,8.4],fov:48}} dpr={[1,1.18]} gl={{alpha:true,antialias:false,powerPreference:"low-power"}} onCreated={({gl})=>{gl.setClearColor("#080b14",0);}}>
   <ambientLight intensity={.75}/>
   <pointLight position={[-3,3,3]} color="#8c78ff" intensity={8}/>
   <pointLight position={[3,-2,2]} color="#57d4e6" intensity={4}/>
   <Suspense fallback={null}><ParticleField/><Stars radius={18} depth={7} count={450} factor={2.2} saturation={0} fade speed={.15}/><Crystal/><FloatingPanels/></Suspense>
  </Canvas>
 </div>;
}
