import type { DeviceInfo } from "../types/network";

export function applyInactiveDevices(
  networkDevices: Record<string, DeviceInfo>,
  inactiveDevices: readonly string[],
): Record<string, DeviceInfo> {
  return Object.fromEntries(
    Object.entries(networkDevices).map(([label, device]) => [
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
}

export function toggleInactiveDevice(
  inactiveDevices: readonly string[],
  label: string,
): string[] {
  return inactiveDevices.includes(label)
    ? inactiveDevices.filter((deviceLabel) => deviceLabel !== label)
    : [...inactiveDevices, label];
}
