export type Technology = {
  /** Stable key, e.g. 'react' */
  id: string
  /** Label shown to visitors */
  name: string
  /** URL of the model under public/, e.g. '/models/react.glb' */
  model: string
  position: [x: number, y: number, z: number]
}

// Filled in by the project owner. Each entry becomes one 3D object in the scene.
export const technologies: Technology[] = []
