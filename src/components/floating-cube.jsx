"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useTheme } from "next-themes"

export function FloatingCube() {
  const meshRef = useRef(null)
  const { resolvedTheme } = useTheme()
  const isLight = resolvedTheme === "light"

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5
      meshRef.current.rotation.y += delta * 0.3
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5
    }
  })

  return (
    <mesh ref={meshRef} position={[2, 0, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={isLight ? "#059669" : "#34d399"}
        transparent
        opacity={isLight ? 0.25 : 0.8}
        wireframe
      />
    </mesh>
  )
}