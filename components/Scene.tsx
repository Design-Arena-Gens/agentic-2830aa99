'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Environment, Float, Sparkles, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface Reward {
  name: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  color: string
}

interface SceneProps {
  isOpening: boolean
  reward: Reward | null
}

function Case({ isOpening, reward }: SceneProps) {
  const caseRef = useRef<THREE.Group>(null)
  const lidRef = useRef<THREE.Mesh>(null)
  const openProgress = useRef(0)

  useFrame((state, delta) => {
    if (caseRef.current) {
      if (!isOpening && !reward) {
        caseRef.current.rotation.y += delta * 0.3
      }
    }

    if (isOpening && lidRef.current) {
      openProgress.current = Math.min(openProgress.current + delta * 0.8, 1)
      lidRef.current.position.y = 1 + openProgress.current * 3
      lidRef.current.rotation.x = openProgress.current * Math.PI * 0.3
    } else if (!isOpening && !reward) {
      openProgress.current = Math.max(openProgress.current - delta * 2, 0)
      if (lidRef.current) {
        lidRef.current.position.y = 1 + openProgress.current * 3
        lidRef.current.rotation.x = openProgress.current * Math.PI * 0.3
      }
    }
  })

  const caseColor = reward ? reward.color : '#4a90e2'

  return (
    <group ref={caseRef} position={[0, 0, 0]}>
      {/* Base */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.5, 2, 2.5]} />
        <meshStandardMaterial
          color={caseColor}
          metalness={0.8}
          roughness={0.2}
          emissive={caseColor}
          emissiveIntensity={reward ? 0.5 : 0.1}
        />
      </mesh>

      {/* Lid */}
      <mesh ref={lidRef} position={[0, 1, 0]} castShadow>
        <boxGeometry args={[2.5, 0.5, 2.5]} />
        <meshStandardMaterial
          color={caseColor}
          metalness={0.9}
          roughness={0.1}
          emissive={caseColor}
          emissiveIntensity={reward ? 0.6 : 0.2}
        />
      </mesh>

      {/* Decorative elements */}
      <mesh position={[0, 0, 1.26]}>
        <boxGeometry args={[2, 1.5, 0.02]} />
        <meshStandardMaterial
          color="#ffd700"
          metalness={1}
          roughness={0}
        />
      </mesh>

      {reward && (
        <>
          <Sparkles
            count={100}
            scale={6}
            size={6}
            speed={0.4}
            opacity={1}
            color={reward.color}
          />
          <pointLight
            position={[0, 2, 0]}
            intensity={2}
            color={reward.color}
            distance={10}
          />
        </>
      )}
    </group>
  )
}

function RewardItem({ reward }: { reward: Reward | null }) {
  const itemRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (itemRef.current) {
      itemRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })

  if (!reward) return null

  const scale = reward.rarity === 'legendary' ? 1.2 : reward.rarity === 'epic' ? 1 : 0.8

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={itemRef} position={[0, 3, 0]} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color={reward.color}
          emissive={reward.color}
          emissiveIntensity={0.8}
          metalness={0.9}
          roughness={0.1}
          distort={0.4}
          speed={2}
        />
      </mesh>
    </Float>
  )
}

function Particles() {
  const count = 1000
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    return pos
  }, [])

  const particlesRef = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ffffff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

export default function Scene({ isOpening, reward }: SceneProps) {
  return (
    <>
      <color attach="background" args={['#1a1a2e']} />
      <fog attach="fog" args={['#1a1a2e', 10, 25]} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} />

      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        castShadow
        color="#4a90e2"
      />

      <Environment preset="sunset" />

      <Case isOpening={isOpening} reward={reward} />
      <RewardItem reward={reward} />
      <Particles />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <MeshTransmissionMaterial
          background={new THREE.Color('#1a1a2e')}
          transmission={0.5}
          thickness={0.5}
          roughness={0.4}
          metalness={0.1}
          color="#0f3460"
        />
      </mesh>
    </>
  )
}
