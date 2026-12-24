import React, { useEffect, useState, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function Core({ reduced }) {
  const core = useRef()
  const ring = useRef()
  useFrame((state, delta) => {
    if (reduced) return
    if (core.current) {
      core.current.rotation.y += delta * .16
      core.current.rotation.x = Math.sin(state.clock.elapsedTime * .4) * .15 + state.pointer.y * .12
    }
    if (ring.current) ring.current.rotation.z += delta * .07
  })
  return <group>
    <mesh ref={core}><icosahedronGeometry args={[1.12, 4]}/><meshStandardMaterial color="#4b9bff" emissive="#124b98" emissiveIntensity={.7} wireframe/></mesh>
    <mesh scale={.72}><icosahedronGeometry args={[1.12, 3]}/><meshStandardMaterial color="#1d5cb9" metalness={.5} roughness={.25}/></mesh>
    <mesh ref={ring} rotation={[1.2,.3,.1]}><torusGeometry args={[1.55,.008,8,160]}/><meshBasicMaterial color="#73baff"/></mesh>
  </group>
}
export default function HeroScene() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return <Canvas frameloop={reduced ? 'demand' : 'always'} dpr={[1,1.5]} camera={{position:[0,0,5.4],fov:42}} gl={{alpha:true,antialias:true,powerPreference:'low-power'}}>
    <ambientLight intensity={1}/><pointLight position={[2,3,4]} color="#62adff" intensity={22}/><pointLight position={[-3,-2,3]} color="#766bff" intensity={8}/><Core reduced={reduced}/>
  </Canvas>
}
