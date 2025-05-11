import React, { useRef, useEffect } from 'react'
import { useGLTF, useAnimations, Environment} from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

export default function Model(props) {
  const group = useRef()
  const { nodes, materials, animations } = useGLTF('cyber_orb.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    materials.shell.metalness = 0.1
    materials.shell.opacity = 1
    materials.shell.color = new THREE.Color(0x7a018c)
    materials.shell.roughness = 100
    materials.shell.ior = 1.3// Higher IOR for stronger refraction
    materials.shell.transmission = 0.95// Nearly fully transparent
    materials.shell.thickness = 1.5 // Increased thickness for more distortion
   
    materials.shell.clearcoat = 1
    materials.shell.clearcoatRoughness = 1000
    
    materials.material.emissiveIntensity = 10.0 // Much stronger emission
    materials.material.emissive = new THREE.Color(0x0000ff)

    materials.frame.color = new THREE.Color(0xec6bff)
    materials.frame.metalness = 0.3
  }, [materials])

  useEffect(() => {
    console.log(animations);

    if (animations && animations.length > 0) {
      const animationName = animations[0].name;
      const action = actions[animationName];
      
      if (action) {
        action.play();
      }
    }
  }, [actions, animations]);

 
  return (
    <>
     <directionalLight position={[5, 5, 5]} color="#ffbc16" intensity={0.1} castShadow />
      <directionalLight position={[-5, 5, -5]} color="#ff08ce" intensity={0.1} castShadow/>
      <directionalLight position={[0, -5, 0]} color="#ff4d00" intensity={0.1} castShadow/>
      <ambientLight intensity={1} color="#ff002b" />
      <Environment preset='dawn' background={false} blur={0.2} />

      <EffectComposer>
        <Bloom
          intensity={0.8}
          width={300}
          height={300}
          kernelSize={3}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.7}
          mipmapBlur={false}
        />

        <group ref={group} {...props} dispose={null}>
          <group name="Sketchfab_Scene">
            <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
              <group name="root">
                <group name="GLTF_SceneRootNode" rotation={[Math.PI / 2, 0, 0]}>
                  <group name="Sphere001_0">
                    <mesh name="Object_4" geometry={nodes.Object_4.geometry} material={materials.shell} />
                  </group>
                  <group name="Sphere002_1" scale={0.72}>
                    <mesh name="Object_6" geometry={nodes.Object_6.geometry} material={materials.material} />
                  </group>
                  <group name="Sphere003_2" />
                  <group name="Sphere004_3">
                    <mesh name="Object_9" geometry={nodes.Object_9.geometry} material={materials.frame} />
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
        </EffectComposer>
    </>
  )
}

useGLTF.preload('cyber_orb.glb')
