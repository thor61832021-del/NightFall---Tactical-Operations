import { Engine as BabylonEngine } from '@babylonjs/core/Engines/engine.js'
import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera.js'
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight.js'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial.js'
import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder.js'
import { Color3 } from '@babylonjs/core/Maths/math.color.js'
import { Vector3 } from '@babylonjs/core/Maths/math.vector.js'
import { Scene } from '@babylonjs/core/scene.js'

export class Engine {
  private readonly engine: BabylonEngine
  private readonly scene: Scene

  constructor(canvas: HTMLCanvasElement) {
    this.engine = new BabylonEngine(canvas, true, {
      preserveDrawingBuffer: false,
      stencil: true,
    })
    this.scene = new Scene(this.engine)
    this.scene.clearColor.set(0.035, 0.047, 0.063, 1)

    const camera = new FreeCamera('operator-camera', new Vector3(0, 1.7, -5), this.scene)
    camera.setTarget(new Vector3(0, 1, 0))
    camera.minZ = 0.1

    const ambientLight = new HemisphericLight(
      'ambient-light',
      new Vector3(0, 1, 0),
      this.scene,
    )
    ambientLight.intensity = 0.8
    ambientLight.diffuse = new Color3(0.62, 0.72, 0.86)
    ambientLight.groundColor = new Color3(0.12, 0.16, 0.2)

    const ground = MeshBuilder.CreateGround(
      'street-preview',
      { width: 40, height: 40 },
      this.scene,
    )
    const asphalt = new PBRMaterial('asphalt-preview', this.scene)
    asphalt.albedoColor = new Color3(0.055, 0.07, 0.085)
    asphalt.roughness = 0.82
    ground.material = asphalt

    this.engine.runRenderLoop(() => this.scene.render())
    window.addEventListener('resize', this.resize)
  }

  private readonly resize = () => this.engine.resize()

  dispose() {
    window.removeEventListener('resize', this.resize)
    this.scene.dispose()
    this.engine.dispose()
  }
}
