import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { NetworkTopology } from "./NetworkTopology";

interface NetworkSceneProps {
  onSelect: (label: string) => void;
  selectedDevice: string | null;
  activeRoute: string[] | null;
}

export function NetworkScene({
  onSelect,
  selectedDevice,
  activeRoute,
}: NetworkSceneProps) {
  return (
    <Canvas
      shadows
      camera={{
        position: [8, 5, 11],
        fov: 45,
      }}
    >
      <NetworkTopology
        onSelect={onSelect}
        selectedDevice={selectedDevice}
        activeRoute={activeRoute}
      />

      <gridHelper
        args={[14, 14]}
        position={[0, -2.6, 0]}
      />

      <OrbitControls
        enableDamping={false}
        minDistance={5}
        maxDistance={20}
      />
    </Canvas>
  );
}
