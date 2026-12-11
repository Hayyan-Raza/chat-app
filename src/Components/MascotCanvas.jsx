import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useLoader, useFrame } from '@react-three/fiber';
import { Center, Environment } from '@react-three/drei';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader';
import * as THREE from 'three';
import model from '../assets/mascot.fbx';
function Model() {
  const fbx = useLoader(FBXLoader, model);
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;

    const targetRotationY = mouse.current.x * 0.5;
    const targetRotationX = -mouse.current.y * 0.3;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotationY,
      0.09
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotationX,
      0.09
    );
  });

  return (
    <group ref={groupRef}>
      <Center position={[0, -0.4, 0]}>
        <primitive object={fbx} scale={0.015} />
      </Center>
    </group>
  );
}

export default function Mascot() {
    const cameraPosition = new Array(0, 0, 5);
    return (
    <div
      style={{
        width: '220px',
        height: '140px',
        margin: '0 auto',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <Canvas camera={{ position: cameraPosition, fov: 45 }}>
        <ambientLight intensity={0.9} />
        {/* <directionalLight position={[5, 5, 5]} intensity={1.5} /> */}
        <Environment preset="city" />

        <Suspense fallback={null}>
          <Model />
        </Suspense>
      </Canvas>
    </div>
  );
}
