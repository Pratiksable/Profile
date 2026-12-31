import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { logos, type Logo } from '../logos'

const DEEP = '#253d2c'
const FOREST = '#2e6f40'
const LEAF = '#68ba7f'
const MINT = '#cfffdc'
const RADIUS = 1.45
// Furthest anything gets from the centre: outer orbit, token, label and a little perspective
const REACH = 3.15
const HOME = { lat: 12.97, lon: 77.59 } // Bengaluru

/** Position on the globe for a latitude and longitude in degrees. */
function onGlobe(lat: number, lon: number, radius: number) {
  const phi = THREE.MathUtils.degToRad(lat)
  const theta = THREE.MathUtils.degToRad(lon)
  return new THREE.Vector3(Math.cos(phi) * Math.cos(theta), Math.sin(phi), -Math.cos(phi) * Math.sin(theta)).multiplyScalar(radius)
}

/** Continents drawn as dots, sampled from a map where water is white. */
function Land() {
  const mask = useLoader(THREE.ImageLoader, import.meta.env.BASE_URL + 'textures/earth-water.png')
  const mesh = useRef<THREE.InstancedMesh>(null)

  const points = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 720
    canvas.height = 360
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!
    ctx.drawImage(mask, 0, 0, canvas.width, canvas.height)
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data

    const found: THREE.Vector3[] = []
    const total = 14000
    const golden = 180 * (3 - Math.sqrt(5))
    for (let i = 0; i < total; i++) {
      const lat = THREE.MathUtils.radToDeg(Math.asin(1 - (i / (total - 1)) * 2))
      const lon = ((i * golden) % 360) - 180
      const x = Math.min(canvas.width - 1, Math.floor(((lon + 180) / 360) * canvas.width))
      const y = Math.min(canvas.height - 1, Math.floor(((90 - lat) / 180) * canvas.height))
      if (pixels[(y * canvas.width + x) * 4] < 128) found.push(onGlobe(lat, lon, RADIUS + 0.004))
    }
    return found
  }, [mask])

  useLayoutEffect(() => {
    const dot = new THREE.Object3D()
    points.forEach((p, i) => {
      dot.position.copy(p)
      dot.lookAt(p.x * 2, p.y * 2, p.z * 2)
      dot.updateMatrix()
      mesh.current!.setMatrixAt(i, dot.matrix)
    })
    mesh.current!.instanceMatrix.needsUpdate = true
  }, [points])

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, points.length]} frustumCulled={false}>
      <circleGeometry args={[0.016, 8]} />
      <meshBasicMaterial color={LEAF} />
    </instancedMesh>
  )
}

/** Pulsing marker on the home city. */
function Home() {
  const ring = useRef<THREE.Mesh>(null)
  const position = useMemo(() => onGlobe(HOME.lat, HOME.lon, RADIUS + 0.02), [])
  const outward = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize()), [position])
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime % 2) / 2
    ring.current?.scale.setScalar(1 + t * 2.5)
    if (ring.current) (ring.current.material as THREE.MeshBasicMaterial).opacity = 1 - t
  })
  return (
    <group position={position} quaternion={outward}>
      <mesh>
        <circleGeometry args={[0.04, 24]} />
        <meshBasicMaterial color={MINT} />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.045, 0.056, 32]} />
        <meshBasicMaterial color={MINT} transparent />
      </mesh>
    </group>
  )
}

/** A round token with the tool's logo raised on its face. */
function Token({ logo }: { logo: Logo }) {
  const geometry = useMemo(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg"><path d="${logo.path}"/></svg>`
    const shapes = new SVGLoader().parse(svg).paths.flatMap((p) => SVGLoader.createShapes(p))
    const geometry = new THREE.ExtrudeGeometry(shapes, { depth: logo.box * 0.12, bevelEnabled: false, curveSegments: 8 })
    geometry.center()
    geometry.rotateX(Math.PI) // SVG's y axis points down
    const size = 0.2 / logo.box
    geometry.scale(size, size, size)
    return geometry
  }, [logo])

  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.05, 40]} />
        <meshBasicMaterial attach="material-0" color={LEAF} />
        <meshBasicMaterial attach="material-1" color="#f4fff7" />
        <meshBasicMaterial attach="material-2" color={LEAF} />
      </mesh>
      <mesh geometry={geometry} position={[0, 0, 0.04]}>
        <meshBasicMaterial attach="material-0" color={DEEP} />
        <meshBasicMaterial attach="material-1" color={FOREST} />
      </mesh>
    </group>
  )
}

/** Name pill drawn to a canvas, so it can float in the 3D scene. */
function Label({ text }: { text: string }) {
  const { texture, aspect } = useMemo(() => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    const font = '600 44px system-ui, sans-serif'
    ctx.font = font
    canvas.width = Math.ceil(ctx.measureText(text).width) + 48
    canvas.height = 72
    ctx.font = font
    ctx.fillStyle = DEEP
    ctx.roundRect(0, 0, canvas.width, 72, 36)
    ctx.fill()
    ctx.fillStyle = MINT
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, canvas.width / 2, 39)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return { texture, aspect: canvas.width / canvas.height }
  }, [text])

  return (
    <sprite position={[0, -0.27, 0]} scale={[0.12 * aspect, 0.12, 1]}>
      <spriteMaterial map={texture} transparent />
    </sprite>
  )
}

const facing = new THREE.Quaternion()

function Satellite({ radius, speed, phase, label }: { radius: number; speed: number; phase: number; label: string }) {
  const body = useRef<THREE.Group>(null)
  const token = useRef<THREE.Group>(null)
  const coin = useRef<THREE.Group>(null)
  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime * speed + phase
    body.current?.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius)
    if (body.current && token.current) {
      // Face the camera despite the tilted orbit, then sway to show depth
      body.current.getWorldQuaternion(facing).invert()
      token.current.quaternion.copy(facing).multiply(camera.quaternion)
      coin.current?.rotation.set(0, Math.sin(clock.elapsedTime + phase) * 0.45, 0)
    }
  })
  return (
    <group ref={body}>
      <group ref={token}>
        <group ref={coin}>
          <Token logo={logos[label]} />
        </group>
        <Label text={label} />
      </group>
    </group>
  )
}

const orbits: { radius: number; tilt: [number, number, number]; speed: number; labels: string[] }[] = [
  { radius: 1.8, tilt: [0.4, 0, 0.3], speed: 0.2, labels: ['Go', 'Python', 'Linux', 'React'] },
  { radius: 2.15, tilt: [-0.45, 0, -0.35], speed: -0.14, labels: ['Docker', 'Kubernetes', 'AWS', 'Terraform'] },
  { radius: 2.5, tilt: [0.75, 0, -0.1], speed: 0.1, labels: ['TypeScript', 'GitHub Actions', 'CI/CD', 'Prometheus', 'Grafana'] },
]

function World() {
  const world = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const { width, height } = useThree((state) => state.viewport)

  // Beside the text on wide screens. On narrow ones the canvas is its own block, so centre it.
  // The scale comes from the free space, so orbits, tokens and labels all stay on screen.
  const narrow = useThree((state) => state.size.width < 768)
  const scale = Math.min((width * (narrow ? 1 : 0.5)) / (2 * REACH), height / (2 * REACH))
  const position: [number, number, number] = narrow ? [0, 0, 0] : [width / 2 - REACH * scale - width * 0.01, 0, 0]

  useFrame(({ pointer, clock }, delta) => {
    // Sway around India rather than turning all the way round
    if (spin.current) spin.current.rotation.y = -2.93 + Math.sin(clock.elapsedTime * 0.15) * 0.8
    if (world.current) {
      // Lean towards the mouse
      world.current.rotation.x = THREE.MathUtils.damp(world.current.rotation.x, -pointer.y * 0.2, 3, delta)
      world.current.rotation.y = THREE.MathUtils.damp(world.current.rotation.y, pointer.x * 0.35, 3, delta)
    }
  })

  return (
    <group position={position} scale={scale}>
      <group ref={world}>
        <group rotation={[0.2, 0, -0.2]}>
          <group ref={spin} rotation={[0, -2.93, 0]}>
            <mesh>
              <sphereGeometry args={[RADIUS, 64, 64]} />
              <meshBasicMaterial color={DEEP} />
            </mesh>
            <Suspense fallback={null}>
              <Land />
            </Suspense>
            <Home />
          </group>
        </group>

        {orbits.map((o) => (
          <group key={o.radius} rotation={o.tilt}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[o.radius, 0.004, 8, 160]} />
              <meshBasicMaterial color={FOREST} transparent opacity={0.35} />
            </mesh>
            {o.labels.map((label, i) => (
              <Satellite key={label} radius={o.radius} speed={o.speed} phase={(i * Math.PI * 2) / o.labels.length + o.radius * 2} label={label} />
            ))}
          </group>
        ))}
      </group>
    </group>
  )
}

/** True when the browser would have to draw 3D on the processor, without a graphics chip. */
function noGpu() {
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
  if (!gl) return true
  // Some browsers allow the context anyway, so check the renderer's name too
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  return /swiftshader|llvmpipe|software/i.test(renderer)
}

export default function Scene() {
  // Draw a still picture instead of animating if motion is unwanted or too costly
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches || noGpu())
  const [visible, setVisible] = useState(true)

  // Stop drawing while the globe is scrolled out of view
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(document.querySelector('.scene')!)
    return () => observer.disconnect()
  }, [])

  return (
    <Canvas
      flat
      camera={{ position: [0, 0, 14], fov: 20.4 }}
      dpr={[1, 1.5]}
      frameloop={still ? 'demand' : visible ? 'always' : 'never'}
      eventSource={document.getElementById('root')!}
      eventPrefix="client"
      aria-hidden="true"
    >
      <World />
    </Canvas>
  )
}
