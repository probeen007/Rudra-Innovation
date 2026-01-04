import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { ReactNode, Suspense } from 'react'

interface Scene3DProps {
  children: ReactNode
  className?: string
  enableControls?: boolean
}

export default function Scene3D({ children, className = '', enableControls = false }: Scene3DProps) {
  return (
    <div 
      className={`w-full h-full select-none ${className}`} 
      style={{ userSelect: 'none', pointerEvents: 'none' }}
      onDragStart={(e) => e.preventDefault()}
      onMouseDown={(e) => e.preventDefault()}
    >
      <Canvas 
        style={{ touchAction: 'none', pointerEvents: 'none' }}
        gl={{ preserveDrawingBuffer: false }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#86e751" />
        <Suspense fallback={null}>
          {children}
        </Suspense>
        {enableControls && (
          <OrbitControls 
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        )}
      </Canvas>
    </div>
  )
}
