import { Text } from "@react-three/drei";
import type { DeviceProps } from "../../../types/network";

/* ROUTER */
export function Router({
  position,
  label,
  onSelect,
  selected,
}: DeviceProps) {
  return (
    <group
      position={position}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(label);
      }}
    >
      <mesh castShadow>
        <boxGeometry args={[2.4, 1, 1.5]} />
        <meshStandardMaterial
          color={selected ? "#60a5fa" : "#2563eb"}
          emissive={selected ? "#2563eb" : "#000000"}
          emissiveIntensity={selected ? 0.8 : 0}
        />
      </mesh>

      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[2, 0.12, 1.2]} />
        <meshStandardMaterial color="#1e3a8a" />
      </mesh>

      <mesh position={[-0.55, 0, 0.77]}>
        <boxGeometry args={[0.25, 0.18, 0.05]} />
        <meshStandardMaterial
          color="#22c55e"
          emissive="#22c55e"
        />
      </mesh>

      <mesh position={[0, 0, 0.77]}>
        <boxGeometry args={[0.25, 0.18, 0.05]} />
        <meshStandardMaterial
          color="#22c55e"
          emissive="#22c55e"
        />
      </mesh>

      <mesh position={[0.55, 0, 0.77]}>
        <boxGeometry args={[0.25, 0.18, 0.05]} />
        <meshStandardMaterial
          color="#22c55e"
          emissive="#22c55e"
        />
      </mesh>

      <Text
        position={[0, -0.75, 0]}
        fontSize={0.35}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}
