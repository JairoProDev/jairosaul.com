'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface Room3DProps {
  modelPath?: string;
  scale?: number;
}

function Room3DModel({ modelPath = '/models/room.glb', scale = 1 }: Room3DProps) {
  const meshRef = useRef<THREE.Group>(null);
  
  // Si no hay modelo específico, crear una habitación procedural simple
  if (!modelPath || modelPath === '/models/room.glb') {
    return <ProceduralRoom scale={scale} />;
  }

  try {
    const { scene } = useGLTF(modelPath);
    
    useFrame((state) => {
      if (meshRef.current) {
        meshRef.current.rotation.y += 0.002;
      }
    });

    return (
      <group ref={meshRef}>
        <primitive 
          object={scene} 
          scale={[scale, scale, scale]}
          position={[0, -1, 0]}
        />
      </group>
    );
  } catch (error) {
    console.warn('Could not load room model, using procedural room');
    return <ProceduralRoom scale={scale} />;
  }
}

function ProceduralRoom({ scale = 1 }: { scale: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* Suelo */}
      <mesh position={[0, -1.5, 0]} receiveShadow>
        <boxGeometry args={[10, 0.1, 10]} />
        <meshStandardMaterial color="#1a202c" roughness={0.8} />
      </mesh>

      {/* Paredes */}
      <mesh position={[0, 1, -5]} receiveShadow>
        <boxGeometry args={[10, 5, 0.1]} />
        <meshStandardMaterial color="#2d3748" roughness={0.9} />
      </mesh>

      <mesh position={[-5, 1, 0]} receiveShadow>
        <boxGeometry args={[0.1, 5, 10]} />
        <meshStandardMaterial color="#2d3748" roughness={0.9} />
      </mesh>

      <mesh position={[5, 1, 0]} receiveShadow>
        <boxGeometry args={[0.1, 5, 10]} />
        <meshStandardMaterial color="#2d3748" roughness={0.9} />
      </mesh>

      {/* Techo */}
      <mesh position={[0, 3.5, 0]} receiveShadow>
        <boxGeometry args={[10, 0.1, 10]} />
        <meshStandardMaterial color="#1a202c" roughness={0.8} />
      </mesh>

      {/* Escritorio L-Shape (más realista) */}
      {/* Superficie principal */}
      <mesh position={[1.5, -0.4, -2.5]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.08, 1.5]} />
        <meshStandardMaterial color="#4a5568" roughness={0.4} />
      </mesh>

      {/* Extensión lateral */}
      <mesh position={[3.2, -0.4, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[0.4, 0.08, 1.4]} />
        <meshStandardMaterial color="#4a5568" roughness={0.4} />
      </mesh>

      {/* Patas del escritorio (mejor distribuidas) */}
      {[
        [0.5, -1, -2.8],
        [2.5, -1, -2.8],
        [0.5, -1, -1.7],
        [3.4, -1, -1.2],
        [3.0, -1, -0.5]
      ].map((position, index) => (
        <mesh key={index} position={position as [number, number, number]} castShadow>
          <boxGeometry args={[0.08, 1.2, 0.08]} />
          <meshStandardMaterial color="#2d3748" />
        </mesh>
      ))}

      {/* Setup de 3 monitores */}
      {/* Monitor central */}
      <mesh position={[1.5, -0.1, -2.8]} castShadow>
        <boxGeometry args={[0.6, 0.4, 0.05]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[1.5, -0.1, -2.76]} castShadow>
        <boxGeometry args={[0.55, 0.35, 0.01]} />
        <meshStandardMaterial 
          color="#0f4c75" 
          emissive="#3182ce" 
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Monitor izquierdo */}
      <mesh position={[0.7, -0.1, -2.7]} castShadow rotation={[0, 0.2, 0]}>
        <boxGeometry args={[0.6, 0.4, 0.05]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.7, -0.1, -2.66]} castShadow rotation={[0, 0.2, 0]}>
        <boxGeometry args={[0.55, 0.35, 0.01]} />
        <meshStandardMaterial 
          color="#0f4c75" 
          emissive="#38a169" 
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Monitor derecho */}
      <mesh position={[2.3, -0.1, -2.7]} castShadow rotation={[0, -0.2, 0]}>
        <boxGeometry args={[0.6, 0.4, 0.05]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[2.3, -0.1, -2.66]} castShadow rotation={[0, -0.2, 0]}>
        <boxGeometry args={[0.55, 0.35, 0.01]} />
        <meshStandardMaterial 
          color="#0f4c75" 
          emissive="#3182ce" 
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Laptop en la extensión lateral */}
      <mesh position={[3.2, -0.32, -1.2]} castShadow>
        <boxGeometry args={[0.3, 0.02, 0.2]} />
        <meshStandardMaterial color="#1a202c" />
      </mesh>

      {/* Pantalla del laptop */}
      <mesh position={[3.2, -0.2, -1.3]} castShadow rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[0.28, 0.18, 0.01]} />
        <meshStandardMaterial 
          color="#0f4c75" 
          emissive="#3182ce" 
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Teclado retroiluminado */}
      <mesh position={[1.5, -0.35, -2]} castShadow>
        <boxGeometry args={[0.4, 0.02, 0.15]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>

      {/* Teclas del teclado con retroiluminación */}
      {Array.from({ length: 15 }, (_, i) => (
        <mesh key={i} position={[1.2 + (i % 5) * 0.06, -0.34, -2.05 + Math.floor(i / 5) * 0.05]} castShadow>
          <boxGeometry args={[0.04, 0.005, 0.04]} />
          <meshStandardMaterial 
            color="#4a5568" 
            emissive={i % 2 === 0 ? "#3182ce" : "#ffffff"} 
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}

      {/* Mouse blanco */}
      <mesh position={[2.1, -0.34, -2]} castShadow>
        <boxGeometry args={[0.06, 0.03, 0.1]} />
        <meshStandardMaterial color="#f7fafc" roughness={0.2} />
      </mesh>

      {/* Silla ergonómica */}
      <mesh position={[1.5, -0.8, -0.8]} castShadow receiveShadow>
        <boxGeometry args={[0.6, 0.1, 0.6]} />
        <meshStandardMaterial color="#1a202c" />
      </mesh>

      <mesh position={[1.5, 0, -0.8]} castShadow>
        <boxGeometry args={[0.6, 0.8, 0.1]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>

      {/* Estante grande detrás con muchos libros */}
      <mesh position={[1.5, 1, -4.8]} castShadow receiveShadow>
        <boxGeometry args={[4, 4, 0.3]} />
        <meshStandardMaterial color="#2d3748" roughness={0.7} />
      </mesh>

      {/* Estantes horizontales */}
      {[0.5, 1.2, 1.9, 2.6].map((yPos, shelfIndex) => (
        <mesh key={shelfIndex} position={[1.5, yPos - 1, -4.65]} castShadow>
          <boxGeometry args={[3.8, 0.05, 0.25]} />
          <meshStandardMaterial color="#4a5568" />
        </mesh>
      ))}

      {/* Muchos libros en los estantes */}
      {Array.from({ length: 40 }, (_, i) => {
        const shelf = Math.floor(i / 10);
        const bookInShelf = i % 10;
        const colors = ["#3182ce", "#38a169", "#805ad5", "#d69e2e", "#e53e3e", "#319795"];
        return (
          <mesh 
            key={i} 
            position={[
              -0.3 + (bookInShelf * 0.08), 
              0.55 + (shelf * 0.7) - 1, 
              -4.6
            ]} 
            castShadow
          >
            <boxGeometry args={[0.06, Math.random() * 0.2 + 0.15, 0.2]} />
            <meshStandardMaterial 
              color={colors[Math.floor(Math.random() * colors.length)]} 
              roughness={0.8}
            />
          </mesh>
        );
      })}

      {/* Plantas decorativas */}
      <mesh position={[0, -0.3, -3.5]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.3]} />
        <meshStandardMaterial color="#2d3748" />
      </mesh>

      <mesh position={[0, 0, -3.5]} castShadow>
        <sphereGeometry args={[0.2]} />
        <meshStandardMaterial color="#38a169" />
      </mesh>

      {/* Ventana con vista */}
      <mesh position={[4.95, 1.5, -2]} castShadow>
        <boxGeometry args={[0.05, 2.5, 3]} />
        <meshStandardMaterial 
          color="#4299e1" 
          transparent 
          opacity={0.3}
          roughness={0.1}
        />
      </mesh>

      {/* Iluminación LED en el techo */}
      <mesh position={[1.5, 3.4, -2]} castShadow>
        <boxGeometry args={[2, 0.05, 0.1]} />
        <meshStandardMaterial 
          color="#ffffff" 
          emissive="#3182ce" 
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Alfombra azul */}
      <mesh position={[1.5, -1.45, 0]} receiveShadow>
        <boxGeometry args={[4, 0.02, 3]} />
        <meshStandardMaterial color="#2b6cb0" roughness={0.9} />
      </mesh>

      {/* Detalles adicionales: cables organizados */}
      <mesh position={[1.5, -0.45, -2.5]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.3]} />
        <meshStandardMaterial color="#1a202c" />
      </mesh>
    </group>
  );
}

export default function Room3DViewer({ modelPath, scale = 0.8 }: Room3DProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [6, 4, 6], fov: 45 }}
        shadows
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[0, 3, 0]} intensity={0.8} color="#ffff88" />
        <pointLight position={[4, 2, -2]} intensity={0.4} color="#87ceeb" />
        
        <Suspense 
          fallback={
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#666" />
            </mesh>
          }
        >
          <Room3DModel modelPath={modelPath} scale={scale} />
        </Suspense>
        
        <Environment preset="apartment" />
        
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={8}
          maxDistance={15}
          autoRotate={true}
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 6}
        />
      </Canvas>

      {/* Información del modelo */}
      <div className="absolute bottom-4 left-4 z-10 bg-cortex-800/80 backdrop-blur-sm border border-cortex-600/50 rounded-lg px-3 py-2">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
          <span className="text-cortex-200 text-xs">Habitación 3D</span>
        </div>
      </div>
    </div>
  );
}
