import type { DeviceInfo } from "../types/network";

export function getActiveDevices(
  networkDevices: Record<string, DeviceInfo>
): [string, DeviceInfo][] {
  return Object.entries(networkDevices).filter(
    ([, device]) => device.status === "Activo"
  );
}

export function countDevicesByStatus(
  networkDevices: Record<string, DeviceInfo>,
  status: DeviceInfo["status"]
): number {
  return Object.values(networkDevices).filter(
    (device) => device.status === status
  ).length;
}
