import { useRef, useState } from 'react'
import { useCursor } from '@react-three/drei'
import gsap from 'gsap'
import type { Mesh } from 'three'

// 2. Click: quả cầu nhảy lên bằng GSAP
export default function JumpBall() {
  const ref = useRef<Mesh>(null!)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  const jump = () => {
    if (gsap.isTweening(ref.current.position)) return
    gsap.to(ref.current.position, {
      y: 2,
      duration: 0.4,
      ease: 'power2.out',
      yoyo: true,
      repeat: 1,
    })
  }

  return (
    <mesh
      ref={ref}
      position={[0, 0.6, 0]}
      castShadow
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={jump}
    >
      <sphereGeometry args={[0.6, 32, 32]} />
      <meshStandardMaterial color="mediumseagreen" roughness={0.3} />
    </mesh>
  )
}
