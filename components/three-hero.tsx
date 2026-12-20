"use client";
import {Canvas} from "@react-three/fiber";
import {Float} from "@react-three/drei";
import {Suspense,useMemo} from "react";
import * as THREE from "three";
function StarField(){
 const geometry=useMemo(()=>{const g=new THREE.BufferGeometry();const p=new Float32Array(720*3);for(let i=0;i<720;i++){p[i*3]=(Math.random()-.5)*15;p[i*3+1]=(Math.random()-.5)*9;p[i*3+2]=(Math.random()-.5)*5;}g.setAttribute("position",new THREE.BufferAttribute(p,3));return g;},[]);
 return <points geometry={geometry}><pointsMaterial transparent color="#8d8bff" size={.018} sizeAttenuation depthWrite={false}/></points>;
}
function Core(){return <Float speed={1.1} rotationIntensity={.18} floatIntensity={.3}><mesh position={[2.8,0,-1]}><icosahedronGeometry args={[1.25,2]}/><meshStandardMaterial color="#6e64ff" wireframe emissive="#5146d8" emissiveIntensity={.7} transparent opacity={.55}/></mesh><mesh position={[2.8,0,-1]}><icosahedronGeometry args={[.85,1]}/><meshStandardMaterial color="#aa8bff" metalness={.6} roughness={.2} emissive="#745cff" emissiveIntensity={.3} transparent opacity={.12}/></mesh></Float>;}
export function ThreeHero(){return <div className="three-hero" aria-hidden="true"><Canvas camera={{position:[0,0,8],fov:50}} dpr={[1,1.25]} gl={{alpha:true,antialias:false}}><ambientLight intensity={.8}/><pointLight position={[3,2,3]} color="#8a72ff" intensity={8}/><Suspense fallback={null}><StarField/><Core/></Suspense></Canvas></div>;}
