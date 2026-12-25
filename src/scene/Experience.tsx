import { OrbitControls } from '@react-three/drei'
import Floor from './Floor'
import Lights from './Lights'
import DragCone from './demo/DragCone'
import JumpBall from './demo/JumpBall'
import SpinBox from './demo/SpinBox'

export default function Experience() {
  return (
    <>
      <color attach="background" args={['#1b1b2f']} />
      <Lights />

      <SpinBox />
      <JumpBall />
      <DragCone />

      <Floor />

      <OrbitControls makeDefault maxPolarAngle={Math.PI / 2.1} />
    </>
  )
}
