import { Text } from "@react-three/drei";
import type { DeviceProps } from "../../../types/network";

/* SWITCH */
export function Switch({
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
      {/* CUERPO DEL SWITCH */}
      <mesh castShadow>
        <boxGeometry args={[4, 0.7, 1.3]} />
        <meshStandardMaterial
          color={selected ? "#60a5fa" : "#374151"}
          emissive={selected ? "#2563eb" : "#000000"}
          emissiveIntensity={selected ? 0.8 : 0}
        />
      </mesh>

      {/* PANEL FRONTAL */}
      <mesh position={[0, 0, 0.68]}>
        <boxGeometry args={[3.7, 0.5, 0.08]} />
        <meshStandardMaterial color="#111827" />
      </mesh>

      {/* PUERTOS ETHERNET */}
      {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map(
        (x, index) => (
          <mesh
            key={index}
            position={[x, 0, 0.74]}
          >
            <boxGeometry args={[0.3, 0.25, 0.08]} />
            <meshStandardMaterial color="#020617" />
          </mesh>
        )
      )}

      {/* LEDS */}
      {[-1.5, -1, -0.5, 0, 0.5, 1, 1.5].map(
        (x, index) => (
          <mesh
            key={`led-${index}`}
            position={[x, 0.2, 0.74]}
          >
            <boxGeometry args={[0.12, 0.08, 0.05]} />
            <meshStandardMaterial
              color="#22c55e"
              emissive="#22c55e"
              emissiveIntensity={1}
            />
          </mesh>
        )
      )}

      {/* ETIQUETA */}
      <Text
        position={[0, -0.55, 0]}
        fontSize={0.32}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}
