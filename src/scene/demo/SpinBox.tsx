import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useCursor } from '@react-three/drei'
import type { Mesh } from 'three'

// 1. Hover: đổi màu khi rê chuột, click để bật/tắt xoay
export default function SpinBox() {
  const ref = useRef<Mesh>(null!)
  const [hovered, setHovered] = useState(false)
  const [spinning, setSpinning] = useState(true)
  useCursor(hovered)

  useFrame((_, delta) => {
    if (spinning) ref.current.rotation.y += delta
  })

  return (
    <mesh
      ref={ref}
      position={[-2.5, 0.5, 0]}
      castShadow
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setSpinning(!spinning)}
    >
      <boxGeometry />
      <meshStandardMaterial color={hovered ? 'hotpink' : 'orange'} />
    </mesh>
  )
}
