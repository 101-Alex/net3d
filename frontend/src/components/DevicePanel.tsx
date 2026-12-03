import type { DeviceInfo } from "../types/network";

interface DevicePanelProps {
  selectedDevice: string;
  selectedInfo: DeviceInfo;
  onClose: () => void;
  onToggleStatus: () => void;
}

export function DevicePanel({
  selectedDevice,
  selectedInfo,
  onClose,
  onToggleStatus,
}: DevicePanelProps) {
  return (
    <div className="device-panel">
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
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <button
        onClick={() => {
          console.log("¡EL BOTÓN RECIBIÓ EL CLIC!");
          onToggleStatus();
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
  );
}
