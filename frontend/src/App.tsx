import { useState } from "react";
import "./App.css";

import { AppHeader } from "./components/AppHeader";
import { DevicePanel } from "./components/DevicePanel";
import { RouteControls } from "./components/RouteControls";
import { NetworkScene } from "./components/scene/NetworkScene";
import { connections } from "./data/connections";
import { devices } from "./data/devices";
import { getNeighbors } from "./domain/graph";
import { findRoute } from "./domain/routing";
import { useNetworkSimulation } from "./hooks/useNetworkSimulation";





/* APP */
function App() {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  const [destination, setDestination] = useState("PC-02");
  const [origin, setOrigin] = useState("ROUTER");
  const {
    currentDevices,
    toggleDeviceStatus,
  } = useNetworkSimulation(devices);

  const handleSelect = (label: string) => {
    console.log("Seleccionado:", label);
    setSelectedDevice(label);
  };

  const handleToggleStatus = () => {
    if (!selectedDevice) return;

    toggleDeviceStatus(selectedDevice);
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
      <AppHeader />
    
    
    <RouteControls
      origin={origin}
      destination={destination}
      activeRoute={activeRoute}
      onOriginChange={setOrigin}
      onDestinationChange={setDestination}
    />

<main className="scene">

  {selectedDevice && selectedInfo && (
    <DevicePanel
      key={selectedDevice}
      selectedDevice={selectedDevice}
      selectedInfo={selectedInfo}
      onClose={() => setSelectedDevice(null)}
      onToggleStatus={handleToggleStatus}
    />
  )}

        <NetworkScene
          onSelect={handleSelect}
          selectedDevice={selectedDevice}
          activeRoute={activeRoute}
        />
      </main>
    </div>
  );
}


export default App;