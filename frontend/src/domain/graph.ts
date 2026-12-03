import type { Connection } from "../types/network";

export function getNeighbors(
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
