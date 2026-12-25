import React,{useEffect,useMemo,useRef} from 'react';
import {useGLTF,useAnimations} from '@react-three/drei';
import * as THREE from 'three';

/**
 * Drop-in GLB/GLTF character slot.
 * Put a rigged model at public/models/character-main.glb and pass its animation
 * clip name (idle_breathe, walk, sit_study, stretch, pet_cat, sleep_rest,
 * celebrate). The procedural character remains the fallback until the GLB exists.
 */
export function GltfCharacter({src='/models/character-main.glb',clip='idle_breathe',scale=1,position=[0,0,0]}) {
  const root=useRef();
  const gltf=useGLTF(src);
  const model=useMemo(()=>gltf.scene.clone(true),[gltf.scene]);
  const {actions}=useAnimations(gltf.animations,root);
  useEffect(()=>{
    const action=actions?.[clip]||actions?.[Object.keys(actions||{})[0]];
    action?.reset().fadeIn(.25).play();
    return()=>{action?.fadeOut(.2)};
  },[actions,clip]);
  useEffect(()=>{model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=true;}})},[model]);
  return <group ref={root} position={position} scale={scale}><primitive object={model}/></group>;
}
