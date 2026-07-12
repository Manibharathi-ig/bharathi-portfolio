// "use client";

// // import { Canvas } from "@react-three/fiber";
// import { useMemo, useRef } from "react";
// import { Canvas , useFrame, useThree } from "@react-three/fiber"
// import { EffectComposer, Bloom } from "@react-three/postprocessing";
// import * as THREE from "three";

// function ParticleField() {

//   const pointsRef = useRef<THREE.Points>(null);

//   const { pointer } = useThree();

//   const particleCount = 3000;

//   const positions = useMemo(() => {
    

//     const array = new Float32Array(particleCount * 3);

//     for (let i = 0; i < particleCount; i++) {

//       array[i * 3] = (Math.random() - 0.5) * 18;

// array[i * 3 + 1] = Math.random() * 12 - 6;

// array[i * 3 + 2] = (Math.random() - 0.5) * 8;

//     }

//     return array;

//   }, []);
//   const velocities = useMemo(() => {

//   const array = new Float32Array(particleCount * 3);

//   for (let i = 0; i < particleCount; i++) {

//     array[i * 3] = (Math.random() - 0.5) * 0.0004;

//     array[i * 3 + 1] = 0.0003 + Math.random() * 0.0008;

//     array[i * 3 + 2] = (Math.random() - 0.5) * 0.0003;

//   }

//   return array;

// }, []);

// //   return (
// //     <>
// //     </>
// //   );
// // useFrame(() => {
// //   if (!pointsRef.current) return;

// //   pointsRef.current.rotation.y += 0.0004;
// //   pointsRef.current.rotation.x += 0.0001;
// // });
// useFrame(({ clock }) => {

//   if (!pointsRef.current) return;
//   pointsRef.current.position.x = THREE.MathUtils.lerp(
//     pointsRef.current.position.x,
//     pointer.x * 0.4,
//     0.03
// );

// pointsRef.current.position.y = THREE.MathUtils.lerp(
//     pointsRef.current.position.y,
//     pointer.y * 0.3,
//     0.03
// );

//   const positionsArray =
//     pointsRef.current.geometry.attributes.position.array as Float32Array;

//   const t = clock.getElapsedTime();

//   for (let i = 0; i < particleCount; i++) {

//     // positionsArray[i * 3 + 1] += velocities[i];
//   positionsArray[i * 3] +=
//   velocities[i * 3] +
//   Math.sin(t + i) * 0.00015;

// positionsArray[i * 3 + 1] +=
//   velocities[i * 3 + 1];

// positionsArray[i * 3 + 2] +=
//   velocities[i * 3 + 2] +
//   Math.cos(t + i) * 0.00015;

//   if (positionsArray[i * 3 + 1] > 6) {

//     positionsArray[i * 3] = (Math.random() - 0.5) * 20;

//     positionsArray[i * 3 + 1] = -6;

//     positionsArray[i * 3 + 2] = (Math.random() - 0.5) * 12;

// }

//   }

//   pointsRef.current.geometry.attributes.position.needsUpdate = true;

// });

// // const velocities = useMemo(() => {

// //   const array = new Float32Array(particleCount);

// //   for (let i = 0; i < particleCount; i++) {

// //     array[i] = 0.002 + Math.random() * 0.004;

// //   }

// //   return array;

// // }, []);

// return (
//   <points ref={pointsRef}>
//     <bufferGeometry>
//       <bufferAttribute
//         attach="attributes-position"
//         count={particleCount}
//         array={positions}
//         itemSize={3}
//       />
//     </bufferGeometry>

//     <pointsMaterial
//   color="#d8f3ff"
//   size={0.015}
//   sizeAttenuation={true}
//   transparent
//   opacity={0.45}
//   depthWrite={false}
//   blending={THREE.AdditiveBlending}
// />
//   </points>
// );
// }
// function CameraRig() {

//     useFrame(({ camera, clock }) => {

//         const t = clock.getElapsedTime();

//         camera.position.z =
//             5 + Math.sin(t * 0.3) * 0.08;

//     });

//     return null;
// }

// function Scene() {
//   return (
//     <>
//       <ambientLight intensity={0.4} />
      

//       <directionalLight position={[3, 5, 2]} intensity={1} />
//       <ParticleField />
//       <CameraRig />
//       <EffectComposer>
//         <Bloom
//           intensity={1.2}
//           luminanceThreshold={0}
//           luminanceSmoothing={0.9}
//         />
//       </EffectComposer>
//       {/* <mesh>
//         <sphereGeometry args={[0.3, 32, 32]} />
//         <meshBasicMaterial color="red" />
//       </mesh> */}
//     </>
//   );
// }

// export default function HeroBackground() {
//   return (
//     <div className="absolute inset-0 -z-10 overflow-hidden">
//       <Canvas
//         camera={{
//           position: [0, 0, 5],
//           fov: 60,
//         }}
//       >
//         <Scene />
//       </Canvas>
//     </div>
//   );
// }
