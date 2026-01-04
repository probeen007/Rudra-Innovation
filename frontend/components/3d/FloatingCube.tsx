import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

interface FloatingCubeProps {
  position?: [number, number, number]
  color?: string
  scale?: number
}

export default function FloatingCube({ position = [0, 0, 0], color = '#86e751', scale = 1 }: FloatingCubeProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2
      
      // Mouse interaction - slight movement towards pointer
      const mouse = state.pointer
      meshRef.current.position.x = position[0] + mouse.x * 0.1
      meshRef.current.position.z = position[2] + mouse.y * 0.1
      
      // Scale on hover
      const targetScale = hovered ? scale * 1.1 : scale
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    }
  })

  return (
    <RoundedBox
      ref={meshRef}
      args={[1, 1, 1]}
      position={position}
      scale={scale}
      radius={0.1}
      smoothness={4}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial
        color={color}
        metalness={0.8}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={hovered ? 0.5 : 0.2}
      />
    </RoundedBox>
  )
}
