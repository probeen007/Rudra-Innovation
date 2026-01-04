import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface TechNodeProps {
  position?: [number, number, number]
  color?: string
  scale?: number
}

export default function TechNode({ position = [0, 0, 0], color = '#86e751', scale = 1 }: TechNodeProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.3
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.4
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2) * 0.18
      
      // Mouse interaction
      const mouse = state.pointer
      groupRef.current.position.x = position[0] + mouse.x * 0.2
      groupRef.current.position.z = position[2] + mouse.y * 0.2
      
      // Scale on hover
      const targetScale = hovered ? scale * 1.2 : scale
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    }
  })

  return (
    <group 
      ref={groupRef} 
      position={position} 
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Center core */}
      <mesh>
        <icosahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial 
          color={color}
          wireframe={false}
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Orbiting rings */}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[0.6, 0.02, 8, 32]} />
        <meshBasicMaterial 
          color={color}
          transparent
          opacity={0.4}
        />
      </mesh>
      
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.02, 8, 32]} />
        <meshBasicMaterial 
          color={color}
          transparent
          opacity={0.4}
        />
      </mesh>
      
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.6, 0.02, 8, 32]} />
        <meshBasicMaterial 
          color={color}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  )
}
