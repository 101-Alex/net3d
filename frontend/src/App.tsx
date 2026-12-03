import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text, Line } from "@react-three/drei";
import "./App.css";



type Position = [number, number, number];

interface DeviceProps {
  position: Position;
  label: string;
  onSelect: (label: string) => void;
  selected: boolean;
}

interface DeviceInfo {
  type: string;
  ip: string;
  mac: string;
  vlan: number;
  status: string;
  ports: number;
  hostname: string;
  manufacturer: string;
  model: string;
}

const devices: Record<string, DeviceInfo> = {
  ROUTER: {
    type: "Router",
    ip: "192.168.1.1",
    mac: "AA:BB:CC:11:22:33",
    vlan: 10,
    status: "Activo",
    ports: 8,
    hostname: "router-principal",
    manufacturer: "Cisco",
    model: "ISR 4321",
  },

  SWITCH: {
    type: "Switch",
    ip: "192.168.1.2",
    mac: "AA:BB:CC:44:55:66",
    vlan: 10,
    status: "Activo",
    ports: 24,
    hostname: "switch-core",
    manufacturer: "D-Link",
    model: "DGS-1210",
  },

 "PC-01": {
  type: "Computadora",
  ip: "192.168.1.10",
  mac: "AA:BB:CC:77:88:99",
  vlan: 10,
  status: "Activo",
  ports: 1,
  hostname: "PC-01",
  manufacturer: "Dell",
  model: "OptiPlex",
},

"PC-02": {
  type: "Computadora",
  ip: "192.168.1.11",
  mac: "AA:BB:CC:AA:BB:CC",
  vlan: 10,
  status: "Activo",
  ports: 1,
  hostname: "PC-02",
  manufacturer: "HP",
  model: "ProDesk",
  
},
};

function getDeviceInfo(label: string): DeviceInfo | null {
  return devices[label] ?? null;
}


function getActiveDevices(
  networkDevices: Record<string, DeviceInfo>
): [string, DeviceInfo][] {
  return Object.entries(networkDevices).filter(
    ([, device]) => device.status === "Activo"
  );
}


function countDevicesByStatus(
  networkDevices: Record<string, DeviceInfo>,
  status: DeviceInfo["status"]
): number {
  return Object.values(networkDevices).filter(
    (device) => device.status === status
  ).length;
}


/* ROUTER */
function Router({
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

/* SWITCH */
/* SWITCH */
function Switch({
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
/* PC */
function PC({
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

/* CONNECTION */

function Connection({
  start,
  end,
  highlighted = false,
}: {
  start: Position;
  end: Position;
  highlighted?: boolean;
}) {
  return (
    <Line
      points={[start, end]}
      color={highlighted ? "#facc15" : "#22c55e"}
      lineWidth={highlighted ? 6 : 4}
    />
  );
}


/* TOPOLOGY */

function NetworkTopology({
  onSelect,
  selectedDevice,
  activeRoute,
}: {
  onSelect: (label: string) => void;
  selectedDevice: string | null;
  activeRoute: string[] | null;
}) {
  const router: Position = [0, 2.5, 0];
  const switchPosition: Position = [0, 0, 0];
  const pc1: Position = [-2.8, -2.2, 0];
  const pc2: Position = [2.8, -2.2, 0];

  const routeIncludes = (a: string, b: string) =>
    activeRoute !== null &&
    activeRoute.some(
      (device, index) =>
        index < activeRoute.length - 1 &&
        device === a &&
        activeRoute[index + 1] === b,
    ) ||
    activeRoute !== null &&
    activeRoute.some(
      (device, index) =>
        index < activeRoute.length - 1 &&
        device === b &&
        activeRoute[index + 1] === a,
    );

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
        highlighted={routeIncludes("ROUTER", "SWITCH")}
      />

      <Connection
        start={[-0.8, -0.35, 0]}
        end={[-2.8, -1.55, 0]}
        highlighted={routeIncludes("SWITCH", "PC-01")}
      />

      <Connection
        start={[0.8, -0.35, 0]}
        end={[2.8, -1.55, 0]}
        highlighted={routeIncludes("SWITCH", "PC-02")}
      />
    </>
  );
}


/* APP */
function App() {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  const [destination, setDestination] = useState("PC-02");
  const [origin, setOrigin] = useState("ROUTER");
  const [inactiveDevices, setInactiveDevices] = useState<string[]>([]);

  const currentDevices: Record<string, DeviceInfo> =
  Object.fromEntries(
    Object.entries(devices).map(([label, device]) => [
      label,
      {
        ...device,
        status: (
          inactiveDevices.includes(label)
            ? "Inactivo"
            : "Activo"
        ) as DeviceInfo["status"],
      },
    ]),
  );

  const handleSelect = (label: string) => {
    console.log("Seleccionado:", label);
    setSelectedDevice(label);
  };

  const handleToggleStatus = () => {
  if (!selectedDevice) return;

  setInactiveDevices((previous) =>
    previous.includes(selectedDevice)
      ? previous.filter((label) => label !== selectedDevice)
      : [...previous, selectedDevice]
  );
  };

  const selectedInfo = selectedDevice
    ? { ...currentDevices[selectedDevice] }
    : null;

  const activeRoute = findRoute(
    origin,
    destination,
    currentDevices,
    connections,
  );

  console.log(
    "Vecinos del SWITCH:",
    getNeighbors("SWITCH", connections),
  );

  console.log(
    "Ruta seleccionada:",
    activeRoute,
  );


  return (
    <div className="app">
      <header className="header">
        <h1>NET3D</h1>

        <span>
          Visualizador de infraestructura de red
        </span>
      </header>
    
    
    <div className="route-controls">
      <label htmlFor="route-origin">
        Origen:
      </label>

      <select
        id="route-origin"
        value={origin}
        onChange={(event) => setOrigin(event.target.value)}
      >
        <option value="ROUTER">ROUTER</option>
        <option value="SWITCH">SWITCH</option>
        <option value="PC-01">PC-01</option>
        <option value="PC-02">PC-02</option>
      </select>

      <label htmlFor="route-destination">
        Destino:
      </label>

      <select
        id="route-destination"
        value={destination}
        onChange={(event) => setDestination(event.target.value)}
      >
        <option value="ROUTER">ROUTER</option>
        <option value="SWITCH">SWITCH</option>
        <option value="PC-01">PC-01</option>
        <option value="PC-02">PC-02</option>
      </select>

      <span>
        Ruta: {origin} → {destination}
      </span>

      <span>
        {origin === destination
          ? "Selecciona dispositivos diferentes."
          : activeRoute
            ? `Dispositivos en la ruta: ${activeRoute.length}`
            : "No se encontró una ruta disponible."}
      </span>
    </div>

<main className="scene">

  {selectedDevice && selectedInfo && (
    <div
      className="device-panel"
      key={selectedDevice}
    >

      <div className="device-panel-header">
        <div className="device-title">

          <span className="device-icon">
            {selectedInfo.type === "Router"
              ? "R"
              : selectedInfo.type === "Switch"
                ? "S"
                : "PC"}
          </span>

          <h2>
            {selectedDevice}
          </h2>

        </div>

        <button
          className="close-button"
          onClick={() => setSelectedDevice(null)}
        >
          ×
        </button>
      </div>

      <button
        onClick={() => {
          console.log("¡EL BOTÓN RECIBIÓ EL CLIC!");
          handleToggleStatus();
        }}
        style={{
          position: "relative",
          zIndex: 1000,
          pointerEvents: "auto",
          cursor: "pointer",
        }}
      >
        {selectedInfo.status === "Activo"
          ? "Simular fallo"
          : "Reactivar dispositivo"}
      </button>

        <p>
          <strong>Hostname:</strong>{" "}
          {selectedInfo.hostname}
        </p>

        <p>
          <strong>Fabricante:</strong>{" "}
          {selectedInfo.manufacturer}
        </p>

        <p>
          <strong>Modelo:</strong>{" "}
          {selectedInfo.model}
        </p>

        <p>
          <strong>IP:</strong>{" "}
          {selectedInfo.ip}
        </p>

        <p>
          <strong>MAC:</strong>{" "}
          {selectedInfo.mac}
        </p>

        <p>
          <strong>VLAN:</strong>{" "}
          {selectedInfo.vlan}
        </p>

        <p>
          {selectedInfo.status === "Activo" ? "🟢" : "🔴"}{" "}
          {selectedInfo.status}
        </p>

        <p>
          <strong>Puertos:</strong>{" "}
          {selectedInfo.ports}
        </p>


      </div>
  )}

  <Canvas
    shadows
    camera={{
      position: [8, 5, 11],
      fov: 45,
    }}
  >

          <NetworkTopology
            onSelect={handleSelect}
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
      </main>
    </div>
  );
}


type Connection = {
  source: string;
  target: string;
};

const connections: Connection[] = [
  { source: "ROUTER", target: "SWITCH" },
  { source: "SWITCH", target: "PC-01" },
  { source: "SWITCH", target: "PC-02" },
];


function getNeighbors(
  deviceId: string,
  networkConnections: readonly Connection[],
): string[] {
  return networkConnections
    .filter(
      (connection) =>
        connection.source === deviceId ||
        connection.target === deviceId,
    )
    .map((connection) =>
      connection.source === deviceId
        ? connection.target
        : connection.source,
    );
}


function findRoute(
  origin: string,
  destination: string,
  networkDevices: Record<string, DeviceInfo>,
  networkConnections: readonly Connection[],
): string[] | null {
  // Comprobar que existan los dos dispositivos.
  if (
    !networkDevices[origin] ||
    !networkDevices[destination]
  ) {
    return null;
  }

  // Comprobar que ambos estén activos.
  if (
    networkDevices[origin].status !== "Activo" ||
    networkDevices[destination].status !== "Activo"
  ) {
    return null;
  }

  // Cola de rutas pendientes y dispositivos visitados.
  const queue: string[][] = [[origin]];
  const visited = new Set<string>([origin]);

  // Buscar una ruta hasta encontrar el destino.
  while (queue.length > 0) {
    const path = queue.shift()!;
    const current = path[path.length - 1];

    if (current === destination) {
      return path;
    }

    const neighbors = getNeighbors(
      current,
      networkConnections,
    );

    for (const neighbor of neighbors) {
      if (visited.has(neighbor)) {
        continue;
      }

      if (
        !networkDevices[neighbor] ||
        networkDevices[neighbor].status !== "Activo"
      ) {
        continue;
      }

      visited.add(neighbor);
      queue.push([...path, neighbor]);
    }
  }

  // No se encontró una ruta.
  return null;
}



export default App;