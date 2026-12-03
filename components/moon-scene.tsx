'use client'

import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { Suspense, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'

const MOON_RADIUS = 1.5

const rimVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const rimFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uLight;
  uniform float uStrength;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vView), 0.0), 3.0);
    float facing = smoothstep(-0.35, 0.9, dot(vNormal, normalize(uLight)));
    gl_FragColor = vec4(uColor, fresnel * facing * uStrength);
  }
`

function readProgress(el: HTMLElement | null) {
  if (!el) return 0
  const rect = el.getBoundingClientRect()
  const distance = rect.height - window.innerHeight
  return distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

function buildGrid(radius: number) {
  const points: number[] = []
  const seg = 96
  for (let lat = -60; lat <= 60; lat += 20) {
    const phi = (lat * Math.PI) / 180
    const y = Math.sin(phi) * radius
    const r = Math.cos(phi) * radius
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2
      const b = ((i + 1) / seg) * Math.PI * 2
      points.push(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(b) * r, y, Math.sin(b) * r)
    }
  }
  for (let lon = 0; lon < 180; lon += 20) {
    const l = (lon * Math.PI) / 180
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2
      const b = ((i + 1) / seg) * Math.PI * 2
      points.push(
        Math.cos(a) * radius * Math.cos(l), Math.sin(a) * radius, Math.cos(a) * radius * Math.sin(l),
        Math.cos(b) * radius * Math.cos(l), Math.sin(b) * radius, Math.cos(b) * radius * Math.sin(l),
      )
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
  return geometry
}

function buildOrbit(radius: number, color: string, opacity: number) {
  const pts = Array.from({ length: 160 }, (_, i) => {
    const a = (i / 160) * Math.PI * 2
    return new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius)
  })
  const geometry = new THREE.BufferGeometry().setFromPoints(pts)
  return new THREE.LineLoop(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity }))
}

function Moon({ trackRef }: { trackRef: RefObject<HTMLElement | null> }) {
  const texture = useLoader(THREE.TextureLoader, '/textures/moon.png')
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  const rig = useRef<THREE.Group>(null)
  const body = useRef<THREE.Group>(null)
  const light = useRef<THREE.DirectionalLight>(null)
  const orbitA = useRef<THREE.Group>(null)
  const orbitB = useRef<THREE.Group>(null)
  const progress = useRef(0)

  const grid = useMemo(() => buildGrid(MOON_RADIUS * 1.012), [])
  const gridMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#2c3b52', transparent: true, opacity: 0.1 }),
    [],
  )
  const rings = useMemo(
    () => [buildOrbit(MOON_RADIUS * 1.45, '#0e1a2b', 0.22), buildOrbit(MOON_RADIUS * 1.8, '#0e1a2b', 0.12)],
    [],
  )
  const rimUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#f0a040') },
      uLight: { value: new THREE.Vector3(0.3, 0.3, -1) },
      uStrength: { value: 1 },
    }),
    [],
  )

  useFrame((state, delta) => {
    progress.current = THREE.MathUtils.damp(progress.current, readProgress(trackRef.current), 3.5, delta)
    const p = progress.current
    const e = easeInOut(p)
    const wide = state.size.width >= 1024

    // Light swings from behind the moon (eclipse) to the front (fully revealed) as you scroll.
    const angle = THREE.MathUtils.lerp(Math.PI * 0.9, Math.PI * 0.22, e)
    const lightPos = new THREE.Vector3(Math.sin(angle) * 6, 2.2, Math.cos(angle) * 6)
    light.current?.position.copy(lightPos)
    rimUniforms.uLight.value.copy(lightPos).normalize()
    rimUniforms.uStrength.value = THREE.MathUtils.lerp(1.1, 0.35, e)

    if (rig.current) {
      const x = wide ? THREE.MathUtils.lerp(1.55, 1.25, e) : 0
      const y = wide ? THREE.MathUtils.lerp(0, -0.05, e) : THREE.MathUtils.lerp(0.95, 0.8, e)
      const s = (wide ? 1 : 0.62) * THREE.MathUtils.lerp(1, 1.12, e)
      rig.current.position.set(x, y, 0)
      rig.current.scale.setScalar(s)
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -state.pointer.y * 0.12, 2, delta)
      rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, state.pointer.x * 0.18, 2, delta)
    }
    if (body.current) body.current.rotation.y += delta * 0.04 + (p - (body.current.userData.lastP ?? p)) * 2
    if (body.current) body.current.userData.lastP = p

    gridMaterial.opacity = 0.06 + 0.3 * THREE.MathUtils.smoothstep(p, 0.25, 0.6)
    if (orbitA.current) orbitA.current.rotation.y += delta * 0.25
    if (orbitB.current) orbitB.current.rotation.y -= delta * 0.15
  })

  return (
    <>
      <ambientLight intensity={0.35} color="#b9c6d6" />
      <directionalLight ref={light} intensity={3} color="#fff3e2" />
      <group ref={rig}>
        <group ref={body} rotation={[0.25, 0, 0.05]}>
          <mesh>
            <sphereGeometry args={[MOON_RADIUS, 128, 128]} />
            <meshStandardMaterial map={texture} bumpMap={texture} bumpScale={1.5} roughness={1} metalness={0} />
          </mesh>
          <lineSegments geometry={grid} material={gridMaterial} />
        </group>
        <mesh scale={1.06}>
          <sphereGeometry args={[MOON_RADIUS, 64, 64]} />
          <shaderMaterial
            vertexShader={rimVertex}
            fragmentShader={rimFragment}
            uniforms={rimUniforms}
            transparent
            depthWrite={false}
          />
        </mesh>
        <group rotation={[0.42, 0, -0.18]}>
          <primitive object={rings[0]} />
          <group ref={orbitA}>
            <mesh position={[MOON_RADIUS * 1.45, 0, 0]}>
              <sphereGeometry args={[0.035, 16, 16]} />
              <meshBasicMaterial color="#e2852b" />
            </mesh>
          </group>
        </group>
        <group rotation={[-0.3, 0, 0.35]}>
          <primitive object={rings[1]} />
          <group ref={orbitB}>
            <mesh position={[0, 0, MOON_RADIUS * 1.8]}>
              <boxGeometry args={[0.06, 0.06, 0.06]} />
              <meshBasicMaterial color="#0e1a2b" />
            </mesh>
          </group>
        </group>
      </group>
    </>
  )
}

export function MoonScene({ trackRef }: { trackRef: RefObject<HTMLElement | null> }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 35 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <Moon trackRef={trackRef} />
      </Suspense>
    </Canvas>
  )
}
