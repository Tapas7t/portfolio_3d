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
            intensity={3.2}
            position={[-5, 5, -5]}
            scale={[12, 6, 1]}
            color="#FFFFFF"
          />
          {/* Subtle Burgundy Rim Lightformer */}
          <Lightformer
            form="rect"
            intensity={4.2}
            position={[5, -2, -4]}
            scale={[10, 4, 1]}
            color="#461B22"
          />
          {/* Warm Ivory Fill Strip */}
          <Lightformer
            form="rect"
            intensity={2.2}
            position={[0, 8, 2]}
            scale={[8, 3, 1]}
            color="#FBF8F3"
          />
          {/* Warm Amber / Burgundy Specular Accent Ring */}
          <Lightformer
            form="ring"
            intensity={2.8}
            position={[2, -4, 3]}
            scale={5}
            color="#5A232C"
          />
        </group>
      </Environment>

      {/* Ambient Baseline - Warm ivory ambient fill ensuring clear arrow silhouette on cream */}
      <ambientLight intensity={0.55} color="#FBF8F3" />

      {/* Primary Key Light - Crisp studio beam from top-left */}
      <directionalLight
        position={[-5, 7, 4]}
        intensity={2.2}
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

      {/* Subtle Burgundy Rim Spotlight */}
      <spotLight
        position={[6, -2, -4]}
        intensity={4.5}
        color="#461B22"
        angle={0.65}
        penumbra={0.85}
      />

      {/* Deep Wine Accent Point Light from bottom-left */}
      <pointLight
        position={[-4, -5, -3]}
        intensity={3.2}
        color="#2C0D13"
        distance={15}
      />

      {/* Top Specular Glint - Highlights top metallic curvature */}
      <directionalLight
        position={[1, 5, 2]}
        intensity={1.0}
        color="#F0E6D6"
      />

      {/* Soft Ground Contact Shadow */}
      <ContactShadows
        position={[0, -2.2, 0]}
        opacity={0.65}
        scale={10}
        blur={2.4}
        far={4.5}
        color="#191615"
      />
    </>
  )
}
