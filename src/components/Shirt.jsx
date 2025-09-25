
import React from 'react'
import { Decal, useGLTF, useTexture } from '@react-three/drei'
import { useSnapshot } from 'valtio'
import { state } from './store';
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';

export function Shirt(props) {
    const snap = useSnapshot(state);
    const texture = useTexture(`/${snap.decal}.png`)
    const { nodes, materials } = useGLTF('/shirt_baked_collapsed.glb')
    useFrame((state, delta) => easing.dampC(materials.lambert1.color, snap.color, 0.25, delta))
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.T_Shirt_male.geometry}
        material={materials.lambert1}
        material-roughness={1}
        dispose={null}
      >
        <Decal position={[0, 0.04, 0.15]} rotation={[0, 0, 0]} scale={0.2} map={texture} />
      </mesh>
    </group>
  )
}

useGLTF.preload('/shirt_baked_collapsed.glb');
['/react.png', '/three2.png', '/pmndrs.png'].forEach(useTexture.preload);