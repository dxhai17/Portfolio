import { DragControls } from '@react-three/drei'

// 3. Kéo thả: di chuyển trên mặt sàn
export default function DragCone() {
  return (
    <DragControls axisLock="y">
      <mesh position={[2.5, 0.6, 0]} castShadow>
        <coneGeometry args={[0.6, 1.2, 32]} />
        <meshStandardMaterial color="royalblue" />
      </mesh>
    </DragControls>
  )
}
