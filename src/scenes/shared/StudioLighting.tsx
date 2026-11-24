import React from 'react'

export const StudioLighting: React.FC = () => {
  return (
    <>
      {/* Ambient foundation - subtle deep tone */}
      <ambientLight intensity={0.4} color="#F7F5F2" />

      {/* Primary Key Light - Crisp warm white angled from top-left */}
      <directionalLight
        position={[-4, 6, 5]}
        intensity={1.8}
        color="#FFFFFF"
      />

      {/* Dramatic Rim Light 1 - Deep burgundy rim glow from behind-right */}
      <spotLight
        position={[5, -2, -3]}
        intensity={4.5}
        color="#581526"
        angle={0.6}
        penumbra={0.8}
      />

      {/* Dramatic Rim Light 2 - Dark wine accent from bottom-left */}
      <pointLight
        position={[-3, -4, -2]}
        intensity={3.0}
        color="#350D19"
      />

      {/* Subtle Specular Fill - Highlighting metallic contours */}
      <directionalLight
        position={[2, 3, 4]}
        intensity={0.8}
        color="#E8E6E4"
      />
    </>
  )
}
