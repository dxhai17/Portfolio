export default function Floor() {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[12, 8]} />
      <meshStandardMaterial color="#3a3a5c" />
    </mesh>
  )
}
