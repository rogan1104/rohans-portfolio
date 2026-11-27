 import { useRef, useMemo } from 'react';
 import { Canvas, useFrame, useThree } from '@react-three/fiber';
 import { Float } from '@react-three/drei';
 import * as THREE from 'three';
 
 // Radar rings component
 function RadarRings() {
   const groupRef = useRef<THREE.Group>(null);
   
   useFrame((state) => {
     if (groupRef.current) {
       groupRef.current.rotation.z = state.clock.elapsedTime * 0.1;
     }
   });
 
   const rings = useMemo(() => {
     return [1, 1.5, 2, 2.5, 3].map((radius, i) => {
       const geometry = new THREE.RingGeometry(radius - 0.01, radius, 64);
       return { geometry, radius, opacity: 0.3 - i * 0.05 };
     });
   }, []);
 
   return (
     <group ref={groupRef} position={[0, 0, -2]}>
       {rings.map((ring, i) => (
         <mesh key={i} geometry={ring.geometry}>
           <meshBasicMaterial
             color="#00ff88"
             transparent
             opacity={ring.opacity}
             side={THREE.DoubleSide}
           />
         </mesh>
       ))}
       {/* Crosshairs */}
       <line>
         <bufferGeometry>
           <bufferAttribute
             attach="attributes-position"
             count={2}
             array={new Float32Array([-3.5, 0, 0, 3.5, 0, 0])}
             itemSize={3}
           />
         </bufferGeometry>
         <lineBasicMaterial color="#00ff88" transparent opacity={0.2} />
       </line>
       <line>
         <bufferGeometry>
           <bufferAttribute
             attach="attributes-position"
             count={2}
             array={new Float32Array([0, -3.5, 0, 0, 3.5, 0])}
             itemSize={3}
           />
         </bufferGeometry>
         <lineBasicMaterial color="#00ff88" transparent opacity={0.2} />
       </line>
     </group>
   );
 }
 
 // Sweep line that rotates
 function SweepLine() {
   const lineRef = useRef<THREE.Mesh>(null);
   
   useFrame((state) => {
     if (lineRef.current) {
       lineRef.current.rotation.z = -state.clock.elapsedTime * 0.5;
     }
   });
 
   return (
     <mesh ref={lineRef} position={[0, 0, -1.9]}>
       <planeGeometry args={[3, 0.02]} />
       <meshBasicMaterial
         color="#00ff88"
         transparent
         opacity={0.6}
       />
     </mesh>
   );
 }
 
 // Altitude markers on the side
 function AltitudeMarkers() {
   const groupRef = useRef<THREE.Group>(null);
   
   useFrame((state) => {
     if (groupRef.current) {
       groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
     }
   });
 
   const markers = useMemo(() => {
     return Array.from({ length: 10 }, (_, i) => ({
       y: (i - 5) * 0.4,
       width: i % 2 === 0 ? 0.3 : 0.15,
     }));
   }, []);
 
   return (
     <group ref={groupRef} position={[3.5, 0, -1]}>
       {markers.map((marker, i) => (
         <mesh key={i} position={[0, marker.y, 0]}>
           <planeGeometry args={[marker.width, 0.02]} />
           <meshBasicMaterial color="#00ff88" transparent opacity={0.5} />
         </mesh>
       ))}
     </group>
   );
 }
 
 // HUD corner brackets
 function HUDCorners() {
   const createCorner = (x: number, y: number, rotZ: number) => (
     <group position={[x, y, -1]} rotation={[0, 0, rotZ]}>
       <mesh position={[0.15, 0, 0]}>
         <planeGeometry args={[0.3, 0.02]} />
         <meshBasicMaterial color="#ff6b35" transparent opacity={0.6} />
       </mesh>
       <mesh position={[0, 0.15, 0]}>
         <planeGeometry args={[0.02, 0.3]} />
         <meshBasicMaterial color="#ff6b35" transparent opacity={0.6} />
       </mesh>
     </group>
   );
 
   return (
     <group>
       {createCorner(-2.5, 1.5, 0)}
       {createCorner(2.5, 1.5, Math.PI / 2)}
       {createCorner(2.5, -1.5, Math.PI)}
       {createCorner(-2.5, -1.5, -Math.PI / 2)}
     </group>
   );
 }
 
 // Floating particles
 function Particles() {
   const particlesRef = useRef<THREE.Points>(null);
   
   const particles = useMemo(() => {
     const positions = new Float32Array(100 * 3);
     for (let i = 0; i < 100; i++) {
       positions[i * 3] = (Math.random() - 0.5) * 10;
       positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
       positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 3;
     }
     return positions;
   }, []);
 
   useFrame((state) => {
     if (particlesRef.current) {
       particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
     }
   });
 
   return (
     <points ref={particlesRef}>
       <bufferGeometry>
         <bufferAttribute
           attach="attributes-position"
           count={100}
           array={particles}
           itemSize={3}
         />
       </bufferGeometry>
       <pointsMaterial
         color="#ff6b35"
         size={0.02}
         transparent
         opacity={0.6}
         sizeAttenuation
       />
     </points>
   );
 }
 
 // Mouse-reactive camera controller
 function CameraController({ mousePosition }: { mousePosition: { x: number; y: number } }) {
   const { camera } = useThree();
   
   useFrame(() => {
     const targetX = mousePosition.x * 0.3;
     const targetY = mousePosition.y * 0.2;
     
     camera.position.x += (targetX - camera.position.x) * 0.05;
     camera.position.y += (targetY - camera.position.y) * 0.05;
     camera.lookAt(0, 0, -2);
   });
 
   return null;
 }
 
 // Target reticle
 function TargetReticle() {
   const groupRef = useRef<THREE.Group>(null);
   
   useFrame((state) => {
     if (groupRef.current) {
       groupRef.current.rotation.z = state.clock.elapsedTime * 0.2;
       const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
       groupRef.current.scale.setScalar(scale);
     }
   });
 
   return (
     <Float speed={2} rotationIntensity={0} floatIntensity={0.3}>
       <group ref={groupRef} position={[0, 0, -1.5]}>
         <mesh>
           <ringGeometry args={[0.4, 0.42, 32]} />
           <meshBasicMaterial color="#ff6b35" transparent opacity={0.8} />
         </mesh>
         <mesh>
           <ringGeometry args={[0.25, 0.26, 32]} />
           <meshBasicMaterial color="#ff6b35" transparent opacity={0.5} />
         </mesh>
         {/* Small targeting dots */}
         {[0, 90, 180, 270].map((angle, i) => (
           <mesh
             key={i}
             position={[
               Math.cos((angle * Math.PI) / 180) * 0.5,
               Math.sin((angle * Math.PI) / 180) * 0.5,
               0,
             ]}
           >
             <circleGeometry args={[0.03, 16]} />
             <meshBasicMaterial color="#ff6b35" />
           </mesh>
         ))}
       </group>
     </Float>
   );
 }
 
 interface HeroHUDProps {
   mousePosition: { x: number; y: number };
 }
 
 export function HeroHUD({ mousePosition }: HeroHUDProps) {
   return (
     <Canvas
       camera={{ position: [0, 0, 5], fov: 50 }}
       style={{ background: 'transparent' }}
       gl={{ alpha: true, antialias: true }}
     >
       <CameraController mousePosition={mousePosition} />
       <ambientLight intensity={0.5} />
       <RadarRings />
       <SweepLine />
       <AltitudeMarkers />
       <HUDCorners />
       <TargetReticle />
       <Particles />
     </Canvas>
   );
 }