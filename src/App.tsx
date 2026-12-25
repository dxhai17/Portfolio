import { Canvas } from '@react-three/fiber'
import Experience from './scene/Experience'

export default function App() {
  return (
    <Canvas shadows camera={{ position: [0, 4, 7], fov: 50 }}>
      <Experience />
    </Canvas>
  )
}
