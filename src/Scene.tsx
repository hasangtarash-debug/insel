import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

// پیشرفت اسکرول از ۰ تا ۱ (با Lenis هم کار می‌کند چون از scrollY می‌خواند)
const progress = () => Math.min(1, window.scrollY / Math.max(1, document.body.scrollHeight - innerHeight))
const TOP = new THREE.Color('#ff9a8b'), SEA = new THREE.Color('#00c2c7'), DEEP = new THREE.Color('#061226')

function Rig() { // رنگ پس‌زمینه و دوربین، همراه اسکرول
  const c = useRef(new THREE.Color())
  useFrame(({ camera, scene }) => {
    const p = progress()
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2 - p * 30, 0.08)
    c.current.copy(p < 0.15 ? TOP.clone().lerp(SEA, p / 0.15) : SEA.clone().lerp(DEEP, (p - 0.15) / 0.85))
    scene.background = c.current; scene.fog = new THREE.Fog(c.current, 4, 28 - p * 10)
  })
  return null
}
function Particles({ n, y0, y1, color, size, rise }: any) { // شن چشمک‌زن و حباب
  const ref = useRef<THREE.Points>(null)
  const pos = useMemo(() => { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i*3]=(Math.random()-.5)*20; a[i*3+1]=y0+Math.random()*(y1-y0); a[i*3+2]=(Math.random()-.5)*12 } return a }, [])
  useFrame(({ clock }) => { const r = ref.current!; r.rotation.y = clock.elapsedTime * .02; if (rise) r.position.y = (clock.elapsedTime * .6) % 4 - 2
    ;(r.material as THREE.PointsMaterial).opacity = rise ? .7 : .6 + Math.sin(clock.elapsedTime * 3) * .3 })
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry><pointsMaterial color={color} size={size} transparent depthWrite={false} /></points>
}
function Octopus() { // هشت‌پای low-poly بنفش و صورتی
  const g = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime; g.current!.position.y = -.6 + Math.sin(t * 1.5) * .08
    g.current!.children.slice(2).forEach((m, i) => { m.rotation.z = Math.sin(t * 2 + i) * .25 }) })
  return <group ref={g} position={[2.2, -.6, 0]} scale={.8}>
    <mesh position={[0, 1, 0]}><icosahedronGeometry args={[.9, 1]} /><meshStandardMaterial color="#9b5de5" flatShading /></mesh>
    {[-.3, .3].map(x => <mesh key={x} position={[x, 1.05, .78]}><sphereGeometry args={[.2]} /><meshStandardMaterial color="#fff" /></mesh>)}
    {Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2
      return <mesh key={i} position={[Math.cos(a) * .55, .1, Math.sin(a) * .55]}><capsuleGeometry args={[.13, .9, 4, 8]} /><meshStandardMaterial color="#f15bb5" flatShading /></mesh> })}
  </group>
}
function Beach() { // شن و موج
  const w = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => { const p = w.current!.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * .8 + clock.elapsedTime) * .12); p.needsUpdate = true })
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 2]}><planeGeometry args={[30, 12]} /><meshStandardMaterial color="#f2d9a0" /></mesh>
    <mesh ref={w} rotation={[-Math.PI / 2, 0, 0]} position={[0, -.95, -4]}><planeGeometry args={[30, 6, 40, 8]} /><meshStandardMaterial color="#00c2c7" transparent opacity={.75} /></mesh>
  </>
}
export default function Scene({ light }: { light: boolean }) {
  return <Canvas style={{ position: 'fixed', inset: 0, zIndex: 0 }} camera={{ position: [0, 2, 8], fov: 50 }} dpr={light ? 1 : [1, 1.8]}>
    <Rig /><ambientLight intensity={.9} /><directionalLight position={[3, 6, 4]} intensity={1.2} color="#ffd29d" />
    <Beach /><Octopus />
    <Particles n={light ? 60 : 250} y0={-1} y1={-.6} color="#ffd86b" size={.05} />
    <Particles n={light ? 40 : 160} y0={-30} y1={0} color="#bff" size={.07} rise />
  </Canvas>
}
