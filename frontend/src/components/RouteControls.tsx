interface RouteControlsProps {
  origin: string;
  destination: string;
  activeRoute: string[] | null;
  onOriginChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
}

export function RouteControls({
  origin,
  destination,
  activeRoute,
  onOriginChange,
  onDestinationChange,
}: RouteControlsProps) {
  return (
    <div className="route-controls">
      <label htmlFor="route-origin">
        Origen:
      </label>

      <select
        id="route-origin"
        value={origin}
        onChange={(event) => onOriginChange(event.target.value)}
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
        onChange={(event) => onDestinationChange(event.target.value)}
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
  );
}
