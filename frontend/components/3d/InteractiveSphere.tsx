import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere } from '@react-three/drei'
import * as THREE from 'three'

interface InteractiveSphereProps {
  position?: [number, number, number]
  color?: string
  scale?: number
}

export default function InteractiveSphere({ position = [0, 0, 0], color = '#86e751', scale = 1 }: InteractiveSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005
      meshRef.current.rotation.y += 0.005
      
      const targetScale = hovered ? scale * 1.2 : clicked ? scale * 0.9 : scale
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
      
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5) * 0.15
      
      // Mouse interaction
      const mouse = state.pointer
      meshRef.current.position.x = position[0] + mouse.x * 0.15
      meshRef.current.position.z = position[2] + mouse.y * 0.15
    }
  })

  return (
    <Sphere
      ref={meshRef}
      args={[1, 32, 32]}
      position={position}
      scale={scale}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setClicked(!clicked)}
    >
      <meshPhysicalMaterial
        color={color}
        metalness={0.7}
        roughness={0.3}
        clearcoat={1}
        clearcoatRoughness={0.1}
        emissive={color}
        emissiveIntensity={hovered ? 0.5 : 0.2}
      />
    </Sphere>
  )
}
