import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface WireframePolyhedronProps {
  position?: [number, number, number]
  color?: string
  scale?: number
}

export default function WireframePolyhedron({ position = [0, 0, 0], color = '#86e751', scale = 1 }: WireframePolyhedronProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003
      meshRef.current.rotation.y += 0.005
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.2
      
      // Mouse interaction
      const mouse = state.pointer
      meshRef.current.position.x = position[0] + mouse.x * 0.12
      meshRef.current.position.z = position[2] + mouse.y * 0.12
      
      // Scale on hover
      const targetScale = hovered ? scale * 1.15 : scale
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    }
  })

  return (
    <mesh 
      ref={meshRef} 
      position={position} 
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial 
        color={color} 
        wireframe={true}
        transparent
        opacity={hovered ? 0.9 : 0.6}
      />
    </mesh>
  )
}
