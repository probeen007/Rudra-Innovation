import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface GeometricFrameProps {
  position?: [number, number, number]
  color?: string
  scale?: number
}

export default function GeometricFrame({ position = [0, 0, 0], color = '#86e751', scale = 1 }: GeometricFrameProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x += 0.004
      groupRef.current.rotation.y += 0.006
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.25
      
      // Mouse interaction
      const mouse = state.pointer
      groupRef.current.position.x = position[0] + mouse.x * 0.18
      groupRef.current.position.z = position[2] + mouse.y * 0.18
      
      // Scale on hover
      const targetScale = hovered ? scale * 1.12 : scale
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
      {/* Outer frame */}
      <mesh>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshBasicMaterial 
          color={color}
          wireframe={true}
          transparent
          opacity={0.6}
        />
      </mesh>
      
      {/* Inner rotating cube */}
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial 
          color={color}
          wireframe={true}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      {/* Corner nodes */}
      {[
        [-0.75, -0.75, -0.75],
        [0.75, -0.75, -0.75],
        [-0.75, 0.75, -0.75],
        [0.75, 0.75, -0.75],
        [-0.75, -0.75, 0.75],
        [0.75, -0.75, 0.75],
        [-0.75, 0.75, 0.75],
        [0.75, 0.75, 0.75],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial 
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}
