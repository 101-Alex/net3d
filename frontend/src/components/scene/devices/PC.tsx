import { Text } from "@react-three/drei";
import type { DeviceProps } from "../../../types/network";

/* PC */
export function PC({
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
      <mesh
        position={[0, 0.65, 0]}
        castShadow
      >
        <boxGeometry args={[1.5, 1, 0.25]} />
        <meshStandardMaterial
          color={selected ? "#60a5fa" : "#2563eb"}
          emissive={selected ? "#2563eb" : "#000000"}
          emissiveIntensity={selected ? 0.8 : 0}
        />
      </mesh>

      <mesh position={[0, 0.65, 0.14]}>
        <boxGeometry args={[1.2, 0.7, 0.03]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0369a1"
        />
      </mesh>

      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[0.15, 0.45, 0.15]} />
        <meshStandardMaterial color="#6b7280" />
      </mesh>

      <mesh position={[0, -0.18, 0]}>
        <boxGeometry args={[0.8, 0.12, 0.5]} />
        <meshStandardMaterial color="#4b5563" />
      </mesh>

      <mesh
        position={[0.95, -0.05, 0]}
        castShadow
      >
        <boxGeometry args={[0.45, 0.8, 0.7]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>

      <Text
        position={[0, -0.55, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}
