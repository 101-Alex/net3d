import type { Connection, DeviceInfo } from "../types/network";
import { getNeighbors } from "./graph";

export function findRoute(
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

export function routeIncludes(
  activeRoute: string[] | null,
  a: string,
  b: string,
): boolean {
  return (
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
    )
  );
}
