import { routeIncludes } from "../../domain/routing";
import type { Position } from "../../types/network";
import { Connection } from "./Connection";
import { PC } from "./devices/PC";
import { Router } from "./devices/Router";
import { Switch } from "./devices/Switch";

interface NetworkTopologyProps {
  onSelect: (label: string) => void;
  selectedDevice: string | null;
  activeRoute: string[] | null;
}

export function NetworkTopology({
  onSelect,
  selectedDevice,
  activeRoute,
}: NetworkTopologyProps) {
  const router: Position = [0, 2.5, 0];
  const switchPosition: Position = [0, 0, 0];
  const pc1: Position = [-2.8, -2.2, 0];
  const pc2: Position = [2.8, -2.2, 0];

  return (
    <>
      <Router
        position={router}
        label="ROUTER"
        onSelect={onSelect}
        selected={selectedDevice === "ROUTER"}
      />

      <Switch
        position={switchPosition}
        label="SWITCH"
        onSelect={onSelect}
        selected={selectedDevice === "SWITCH"}
      />

      <PC
        position={pc1}
        label="PC-01"
        onSelect={onSelect}
        selected={selectedDevice === "PC-01"}
      />

      <PC
        position={pc2}
        label="PC-02"
        onSelect={onSelect}
        selected={selectedDevice === "PC-02"}
      />

      <Connection
        start={[0, 1.9, 0]}
        end={[0, 0.4, 0]}
        highlighted={routeIncludes(activeRoute, "ROUTER", "SWITCH")}
      />

      <Connection
        start={[-0.8, -0.35, 0]}
        end={[-2.8, -1.55, 0]}
        highlighted={routeIncludes(activeRoute, "SWITCH", "PC-01")}
      />

      <Connection
        start={[0.8, -0.35, 0]}
        end={[2.8, -1.55, 0]}
        highlighted={routeIncludes(activeRoute, "SWITCH", "PC-02")}
      />
    </>
  );
}
