import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface HexagonalGridProps {
  position?: [number, number, number]
  color?: string
  scale?: number
}

export default function HexagonalGrid({ position = [0, 0, 0], color = '#86e751', scale = 1 }: HexagonalGridProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.002
      groupRef.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * 0.7) * 0.15
    }
  })

  const hexagons = []
  const radius = 0.3
  
  for (let i = 0; i < 7; i++) {
    const angle = (i / 6) * Math.PI * 2
    const x = Math.cos(angle) * 0.8
    const y = Math.sin(angle) * 0.8
    hexagons.push([x, y, 0])
  }

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Center hexagon */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[radius, radius, 0.05, 6]} />
        <meshStandardMaterial 
          color={color}
          wireframe={true}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      {/* Surrounding hexagons */}
      {hexagons.map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <cylinderGeometry args={[radius * 0.7, radius * 0.7, 0.05, 6]} />
          <meshStandardMaterial 
            color={color}
            wireframe={true}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}
