import React, { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const skin = '#b7836c'
const jacket = '#202b3c'
const trim = '#304866'

function Round({ size, position, rotation, color, radius = .06, metalness = 0, children }) {
  const geometry = useMemo(() => new RoundedBoxGeometry(...size, 3, radius), [size[0], size[1], size[2], radius])
  useEffect(() => () => geometry.dispose(), [geometry])
  return <mesh position={position} rotation={rotation} geometry={geometry}>
    <meshStandardMaterial color={color} metalness={metalness} roughness={.55}/>{children}
  </mesh>
}
function makeHair() {
  const positions=[],uvs=[],indices=[]
  const rows=32,cols=96
  function scalp(phi,t) {
    const front=Math.cos(phi)
    const end=1.77-.48*front+.035*Math.sin(phi*5+.4)+.025*Math.sin(phi*9)
    const theta=t*end
    const wave=1+.017*Math.sin(phi*13+theta*5)+.011*Math.sin(phi*23-theta*7)
    return [Math.sin(phi)*Math.sin(theta)*.84*wave,
      2.35+Math.cos(theta)*1.02*wave,
      -.015+Math.cos(phi)*Math.sin(theta)*.89*wave]
  }
  for(let r=0;r<=rows;r++)for(let c=0;c<=cols;c++){
    const phi=c/cols*Math.PI*2
    positions.push(...scalp(phi,r/rows));uvs.push(c/cols,r/rows)
    if(r<rows&&c<cols){const a=r*(cols+1)+c,b=a+cols+1;indices.push(a,b,a+1,a+1,b,b+1)}
  }
  const cap=new THREE.BufferGeometry()
  cap.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
  cap.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2))
  cap.setIndex(indices);cap.computeVertexNormals()
  return cap
}
function HairCap({texture}) {
  const cap=useMemo(makeHair,[])
  useEffect(()=>()=>cap.dispose(),[cap])
  return <mesh geometry={cap}><meshStandardMaterial map={texture} roughness={.86} side={THREE.DoubleSide}/></mesh>
}
function JacketCollar() {
  const geometry=useMemo(()=>{
    const positions=[],indices=[]
    for(let row=0;row<2;row++)for(let i=0;i<=64;i++){
      const a=Math.PI/2+i/64*Math.PI, rear=Math.max(0,-Math.cos(a))
      const y=row===0 ? .94 : 1.19+.17*rear
      const w=row===0?.56:.34, d=row===0?.41:.28
      positions.push(Math.sin(a)*w,y,Math.cos(a)*d)
      if(row===0&&i<64){const n=i;indices.push(n,n+65,n+1,n+1,n+65,n+66)}
    }
    const g=new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
    g.setIndex(indices);g.computeVertexNormals();return g
  },[])
  useEffect(()=>()=>geometry.dispose(),[geometry])
  return <mesh geometry={geometry}><meshStandardMaterial color="#1d2c40" roughness={.85} side={THREE.DoubleSide}/></mesh>
}

function figureMaterial() {
  const material=new THREE.MeshStandardMaterial({roughness:.9})
  material.onBeforeCompile=shader=>{
    shader.uniforms.faceSkin={value:new THREE.Color('#946d59')}
    shader.uniforms.clothColor={value:new THREE.Color(jacket)}
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying float vSkin;\nvarying vec3 vLocal;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvLocal=position;\nvSkin=max(smoothstep(1.22,1.32,position.y),smoothstep(.96,1.09,position.z)*(1.0-smoothstep(.4,.55,position.y)));')
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float vSkin;\nvarying vec3 vLocal;\nuniform vec3 faceSkin;\nuniform vec3 clothColor;')
      .replace('#include <color_fragment>','diffuseColor.rgb=mix(clothColor,faceSkin,vSkin);\nfloat weave=sin(vLocal.x*420.0)*sin(vLocal.y*420.0);\nfloat detail=1.0-smoothstep(.001,.009,length(fwidth(vLocal)));\ndiffuseColor.rgb*=1.0+.07*weave*detail*(1.0-vSkin);')
  }
  return material
}
function decodeFigure(buffer) {
  const header=new Uint32Array(buffer,0,5)
  const count=header[0], sizes=Array.from(header.slice(1))
  let offset=20
  const positions=new Float32Array(buffer,offset,count*3).slice();offset+=count*12
  const uvs=new Float32Array(buffer,offset,count*2);offset+=count*8
  const indices=new Uint32Array(buffer,offset,sizes.reduce((a,b)=>a+b,0))
  const geometry=new THREE.BufferGeometry()
  for(let i=0;i<count;i++){
    const j=i*3, y=positions[j+1]
    const weight=THREE.MathUtils.smoothstep(y,1.28,1.55)
    const k=1-.24*weight
    positions[j]*=k
    positions[j+1]=1.34+(y-1.34)*k
    positions[j+2]*=k
  }
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3))
  geometry.setAttribute('uv',new THREE.BufferAttribute(uvs,2))
  geometry.setIndex(new THREE.BufferAttribute(indices,1))
  let start=0
  sizes.forEach((size,i)=>{geometry.addGroup(start,size,i);start+=size})
  geometry.computeVertexNormals()
  return geometry
}
function Figure() {
  const buffer=useLoader(THREE.FileLoader,'/assets/seated-figure.bin',loader=>loader.setResponseType('arraybuffer'))
  const geometry=useMemo(()=>decodeFigure(buffer),[buffer])
  const hair=useLoader(THREE.TextureLoader,'/assets/portrait-hair.webp')
  hair.colorSpace=THREE.SRGBColorSpace
  const material=useMemo(figureMaterial,[])
  useEffect(()=>()=>{geometry.dispose();material.dispose()},[geometry,material])
  geometry.clearGroups()
  return <group>
    <mesh geometry={geometry} material={material}/>
    <group position={[0,1.34,0]} scale={.76}><group position={[0,-1.34,0]}><HairCap texture={hair}/></group></group>
    <JacketCollar/>
  </group>
}
function editorTexture() {
  const canvas=document.createElement('canvas')
  canvas.width=768;canvas.height=480
  const c=canvas.getContext('2d')
  c.fillStyle='#101b2b';c.fillRect(0,0,768,480)
  c.fillStyle='#18283d';c.fillRect(0,0,768,34);c.fillRect(0,34,153,446)
  c.fillStyle='#91b8ee';c.font='15px monospace';c.fillText('●  ●  ●     workspace',18,23)
  c.fillStyle='#8aa4c5';c.font='13px monospace';c.fillText('EXPLORER',14,62)
  ;['src','components','assets','package.json'].forEach((t,i)=>c.fillText('  '+t,14,98+i*27))
  c.fillStyle='#253a55';c.fillRect(153,35,615,30)
  c.fillStyle='#b5cce9';c.fillText('  portfolio.jsx',168,56)
  const lines=['import React from "react"','','export default function Portfolio() {','  return (','    <main>','      <h1>Hello</h1>','      <ProjectGallery />','    </main>','  )','}']
  lines.forEach((t,i)=>{c.fillStyle='#647d9e';c.fillText(String(i+1).padStart(2,' '),167,94+i*29);c.fillStyle=['#8ebcff','#9cb1d0','#c3a1ff','#80d5ca'][i%4];c.fillText(t,205,94+i*29)})
  c.fillStyle='#285d9e';c.fillRect(0,461,768,19)
  const texture=new THREE.CanvasTexture(canvas)
  texture.colorSpace=THREE.SRGBColorSpace
  return texture
}
function Keyboard() {
  const ref=useRef(null)
  const geometry=useMemo(()=>new RoundedBoxGeometry(.091,.012,.073,2,.006),[])
  useLayoutEffect(()=>{
    const matrix=new THREE.Matrix4()
    for(let r=0;r<5;r++)for(let k=0;k<13;k++){
      matrix.makeTranslation(-.65+k*.108,.091,.99+r*.092)
      ref.current.setMatrixAt(r*13+k,matrix)
    }
    ref.current.instanceMatrix.needsUpdate=true
  },[])
  useEffect(()=>()=>geometry.dispose(),[geometry])
  return <instancedMesh ref={ref} args={[geometry,undefined,65]}>
    <meshStandardMaterial color="#253348" roughness={.55}/>
  </instancedMesh>
}
function Laptop() {
  const screen=useMemo(editorTexture,[])
  useEffect(()=>()=>screen.dispose(),[screen])
  return <group>
    <Round size={[1.72,.055,1.08]} position={[0,.045,1.10]} color="#34445a" radius={.025} metalness={.48}/>
    <Round size={[1.48,.012,.54]} position={[0,.079,1.20]} color="#101a29" radius={.005}/>
    <Keyboard/>
    <Round size={[.43,.008,.20]} position={[0,.08,.75]} color="#52627a" radius={.015}/>
    <group position={[0,.085,1.62]} rotation={[.14,0,0]}>
      <Round size={[1.72,1.04,.045]} position={[0,.52,0]} color="#283b55" radius={.04} metalness={.5}/>
      <mesh position={[0,.53,-.026]} rotation={[0,Math.PI,0]}><planeGeometry args={[1.57,.9]}/><meshBasicMaterial map={screen} toneMapped={false}/></mesh>
      <mesh position={[0,.52,.028]}><circleGeometry args={[.075,32]}/><meshStandardMaterial color="#6f91bc" metalness={.6} roughness={.3}/></mesh>
    </group>
  </group>
}
function StudioFloor() {
  const texture=useMemo(()=>{
    const canvas=document.createElement('canvas')
    canvas.width=512;canvas.height=512
    const c=canvas.getContext('2d')
    c.fillStyle='#101e30';c.fillRect(0,0,512,512)
    c.globalCompositeOperation='destination-in'
    const g=c.createRadialGradient(256,256,30,256,256,256)
    g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(.55,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)')
    c.fillStyle=g;c.fillRect(0,0,512,512)
    const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;return t
  },[])
  useEffect(()=>()=>texture.dispose(),[texture])
  return <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.5,0]}><planeGeometry args={[24,24]}/><meshBasicMaterial map={texture} transparent depthWrite={false}/></mesh>
}
function Desk() {
  const texture=useMemo(()=>{
    const canvas=document.createElement('canvas')
    canvas.width=1024;canvas.height=512
    const c=canvas.getContext('2d')
    const g=c.createLinearGradient(0,0,0,512)
    g.addColorStop(0,'#40362f');g.addColorStop(.48,'#514238');g.addColorStop(1,'#382e29')
    c.fillStyle=g;c.fillRect(0,0,1024,512)
    let seed=19
    const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
    for(let i=0;i<1800;i++){
      const y=rand()*512,x=rand()*1024
      c.strokeStyle=i%2?'rgba(24,16,12,.13)':'rgba(143,113,86,.12)'
      c.lineWidth=.4+rand()*.9
      c.beginPath();c.moveTo(x,y)
      c.bezierCurveTo(x+80,y-2,x+180,y+3,x+320+rand()*300,y+rand()*4);c.stroke()
    }
    const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;return t
  },[])
  const geometry=useMemo(()=>new RoundedBoxGeometry(5.6,.19,3.35,4,.07),[])
  useEffect(()=>()=>{texture.dispose();geometry.dispose()},[texture,geometry])
  return <mesh position={[0,-.12,1.06]} geometry={geometry}>
    <meshStandardMaterial map={texture} roughness={.74}/>
  </mesh>
}
function Studio() {
  return <group>
    <Desk/>
    {[-1,1].map(s=><Round key={s} size={[.16,1.25,2.7]} position={[s*2.38,-.84,1.03]} color="#15243a" radius={.04}/>)}
    <Round size={[1.3,.12,1.3]} position={[0,-.91,-.2]} color="#172438" radius={.1}/>
    <Round size={[1.35,1.4,.19]} position={[0,-.12,-.56]} rotation={[-.12,0,0]} color="#1d2b40" radius={.09}/>
    <Laptop/>
    <StudioFloor/>
    {[-1,1].map(s=><group key={s}>
      <pointLight position={[s*3,2,-2]} color="#608dc7" intensity={7} distance={9}/>
    </group>)}
  </group>
}
function CameraRig({ progress }) {
  const current=useRef(0)
  const invalidate=useThree(state=>state.invalidate)
  useEffect(()=>{
    const render=()=>invalidate()
    window.addEventListener('scroll',render,{passive:true})
    window.addEventListener('resize',render)
    invalidate()
    return ()=>{window.removeEventListener('scroll',render);window.removeEventListener('resize',render)}
  },[invalidate])
  useFrame(({camera,size},delta)=>{
    current.current=THREE.MathUtils.damp(current.current,progress.current,10,Math.min(delta,.05))
    const p=current.current
    const eased=THREE.MathUtils.smoothstep(p,0,1)
    const angle=2.18+THREE.MathUtils.smoothstep(p,.3,1)*.58
    const aspect=size.width/size.height
    const distance=THREE.MathUtils.lerp(6.15,7.05,eased)*Math.max(1, .95/aspect)
    const targetY=THREE.MathUtils.lerp(1.15,.95,eased)
    const targetZ=THREE.MathUtils.lerp(0,.62,eased)
    const offset=THREE.MathUtils.lerp(.8,1.05,eased)*Math.min(1,Math.max(0,(aspect-.7)/.6))
    const rightX=Math.cos(angle), rightZ=-Math.sin(angle)
    const tx=-rightX*offset, tz=targetZ-rightZ*offset
    camera.position.set(tx+Math.sin(angle)*distance,THREE.MathUtils.lerp(2.02,4.1,eased),tz+Math.cos(angle)*distance)
    camera.lookAt(tx,targetY,tz)
    if(Math.abs(current.current-progress.current)>.0002) invalidate()
  })
  return null
}
function PortraitSurface({progress,onReady}) {
  const image=useLoader(THREE.TextureLoader,'/assets/saurabh-hero.webp')
  const size=useThree(state=>state.size)
  const material=useMemo(()=>{
    image.colorSpace=THREE.SRGBColorSpace
    return new THREE.ShaderMaterial({
      transparent:true,depthTest:false,depthWrite:false,
      uniforms:{picture:{value:image},crop:{value:new THREE.Vector2(1,1)},mobile:{value:0},turn:{value:0},slide:{value:0},slideAmount:{value:0},opacity:{value:1}},
      vertexShader:`
        uniform vec2 crop;
        uniform float mobile;
        uniform float turn;
        uniform float slide;
        varying vec2 pictureUv;
        varying float panelX;
        void main(){
          vec2 u=(uv-.5)*crop+.5;
          if(mobile>.5) u.y=1.0-(1.0-uv.y)*crop.y;
          pictureUv=u;
          panelX=uv.x;
          vec2 f=(u-vec2(.505,.66))/vec2(.16,.32);
          vec2 n=(u-vec2(.505,.61))/vec2(.035,.075);
          vec2 b=(u-vec2(.505,.12))/vec2(.40,.23);
          float depth=exp(-dot(f,f))*.72+exp(-dot(n,n))*.22+exp(-dot(b,b))*.27;
          float edge=1.0-smoothstep(.76,1.0,abs(position.x));
          float x=position.x+((position.x-.01)*(cos(turn)-1.0)*depth-sin(turn)*depth*.48)*edge;
          float y=position.y*(1.0+depth*sin(turn)*.035);
          if(mobile>.5) y=y*.62+.38;
          gl_Position=vec4(x-2.12*slide,y,0.0,1.0);
        }`,
      fragmentShader:`
        uniform sampler2D picture;
        uniform float opacity;
        uniform float slideAmount;
        varying vec2 pictureUv;
        varying float panelX;
        void main(){
          gl_FragColor=vec4(texture2D(picture,pictureUv).rgb,opacity*(1.0-smoothstep(.965,1.0,panelX)*step(.001,slideAmount)));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    })
  },[image])
  useEffect(()=>{onReady()},[onReady])
  useEffect(()=>()=>material.dispose(),[material])
  useFrame(()=>{
    const aspect=size.width/size.height
    const mobile=size.width<=760
    const areaAspect=mobile ? aspect/.62 : aspect
    const imageAspect=1672/941
    material.uniforms.crop.value.set(Math.min(1,areaAspect/imageAspect),Math.min(1,imageAspect/areaAspect))
    material.uniforms.mobile.value=mobile?1:0
    material.uniforms.turn.value=THREE.MathUtils.smoothstep(progress.current,0,.6)*.72
    material.uniforms.slide.value=THREE.MathUtils.smoothstep(progress.current,.32,.62)
    material.uniforms.slideAmount.value=material.uniforms.slide.value
    material.uniforms.opacity.value=1
  })
  return <mesh material={material} frustumCulled={false} renderOrder={1000}><planeGeometry args={[2,2,128,80]}/></mesh>
}
function RearStudio({progress}) {
  const group=useRef(null)
  useFrame(()=>{if(group.current)group.current.visible=progress.current>.3})
  return <group ref={group} visible={false}><Figure/><Studio/></group>
}
export default function OrbitScene({progress,active,onReady}) {
  return <Canvas frameloop={active?'demand':'never'} dpr={[1,1.5]} camera={{position:[5,3,-4],fov:40}} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}}>
    <ambientLight intensity={.85} color="#d3dfff"/>
    <directionalLight position={[-3,5,4]} intensity={1.6} color="#ffe0ca"/>
    <directionalLight position={[3,3,-3]} intensity={1.6} color="#608dc7"/>
    <pointLight position={[0,1.5,3]} intensity={1.5} color="#76baff"/>
    <Suspense fallback={null}><RearStudio progress={progress}/></Suspense>
    <CameraRig progress={progress}/>
    <Suspense fallback={null}><PortraitSurface progress={progress} onReady={onReady}/></Suspense>
  </Canvas>
}


