'use client'
import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function ParticleField() {
  const mesh = useRef()
  const { mouse, viewport } = useThree()

  const { positions, colors, sizes } = useMemo(() => {
    const count = 1800
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const palette = [
      new THREE.Color('#30d158'),
      new THREE.Color('#0a84ff'),
      new THREE.Color('#ff375f'),
      new THREE.Color('#f5f5f7'),
    ]

    for (let i = 0; i < count; i++) {
      // Spread wide
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10

      const col = palette[Math.floor(Math.random() * palette.length)]
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b

      sizes[i] = Math.random() * 2.5 + 0.5
    }
    return { positions, colors, sizes }
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (!mesh.current) return

    // Slow drift
    mesh.current.rotation.x = t * 0.008
    mesh.current.rotation.y = t * 0.012

    // Mouse parallax
    mesh.current.position.x = mouse.x * viewport.width * 0.04
    mesh.current.position.y = mouse.y * viewport.height * 0.04
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        transparent
        opacity={0.55}
        size={0.08}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function FloatingSphere({ position, color, speed, radius }) {
  const mesh = useRef()
  const { mouse } = useThree()

  useFrame((state) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    mesh.current.position.x = position[0] + Math.sin(t * speed) * 0.5 + mouse.x * 0.3
    mesh.current.position.y = position[1] + Math.cos(t * speed * 0.7) * 0.4 + mouse.y * 0.2
    mesh.current.position.z = position[2]
  })

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[radius, 32, 32]} />
      <meshBasicMaterial color={color} transparent opacity={0.06} wireframe={false} />
      <lineSegments>
        <edgesGeometry args={[new THREE.SphereGeometry(radius, 12, 8)]} />
        <lineBasicMaterial color={color} transparent opacity={0.12} />
      </lineSegments>
    </mesh>
  )
}

function GridLines() {
  const mesh = useRef()

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = Math.PI / 2
    mesh.current.position.y = -4
  })

  const grid = useMemo(() => {
    const size = 30, divisions = 20
    return new THREE.GridHelper(size, divisions, '#232328', '#161618')
  }, [])

  return <primitive object={grid} />
}

export default function ThreeScene() {
  return (
    <Canvas
      className="three-canvas"
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
    >
      <ParticleField />
      <FloatingSphere position={[3, 1.5, -2]} color="#30d158" speed={0.4} radius={1.8} />
      <FloatingSphere position={[-3.5, -1, -3]} color="#0a84ff" speed={0.35} radius={1.4} />
      <FloatingSphere position={[0.5, -2, -1]} color="#ff375f" speed={0.5} radius={0.9} />
      <GridLines />
      <fog attach="fog" args={['#080809', 8, 20]} />
    </Canvas>
  )
}
