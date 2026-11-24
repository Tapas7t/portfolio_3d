import React from 'react'
import { Environment, Lightformer, ContactShadows } from '@react-three/drei'

export const StudioLighting: React.FC = () => {
  return (
    <>
      {/* 100% Procedural In-Memory Environment Map (Zero network fetch, zero CDN failure) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, -0.3, 0]}>
          {/* Key Overhead Softbox */}
          <Lightformer
            form="rect"
            intensity={3.5}
            position={[-5, 5, -5]}
            scale={[12, 6, 1]}
            color="#FFFFFF"
          />
          {/* Burgundy Dramatic Rim Lightformer */}
          <Lightformer
            form="rect"
            intensity={5.0}
            position={[5, -2, -4]}
            scale={[10, 4, 1]}
            color="#721D32"
          />
          {/* Cool White/Silver Fill Strip */}
          <Lightformer
            form="rect"
            intensity={2.0}
            position={[0, 8, 2]}
            scale={[8, 3, 1]}
            color="#CCD8E8"
          />
          {/* Subtle Burgundy Specular Accent Ring */}
          <Lightformer
            form="ring"
            intensity={3.0}
            position={[2, -4, 3]}
            scale={5}
            color="#581526"
          />
        </group>
      </Environment>

      {/* Ambient Baseline - Low intensity so shadows remain deep and cinematic */}
      <ambientLight intensity={0.4} color="#F7F5F2" />

      {/* Primary Key Light - Crisp focused studio beam from top-left */}
      <directionalLight
        position={[-5, 7, 4]}
        intensity={2.4}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />

      {/* Dramatic Rim Light 1 - Deep burgundy rim from behind-right */}
      <spotLight
        position={[6, -2, -4]}
        intensity={6.0}
        color="#581526"
        angle={0.65}
        penumbra={0.85}
      />

      {/* Dramatic Rim Light 2 - Dark wine accent from bottom-left */}
      <pointLight
        position={[-4, -5, -3]}
        intensity={4.5}
        color="#350D19"
        distance={15}
      />

      {/* Top Specular Glint - Highlights top metallic curvature */}
      <directionalLight
        position={[1, 5, 2]}
        intensity={1.2}
        color="#E8E6E4"
      />

      {/* Soft Ground Contact Shadow */}
      <ContactShadows
        position={[0, -2.2, 0]}
        opacity={0.75}
        scale={10}
        blur={2.4}
        far={4.5}
        color="#20070E"
      />
    </>
  )
}
