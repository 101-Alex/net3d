import { useState } from "react";
import { applyInactiveDevices, toggleInactiveDevice } from "../domain/simulation";
import type { DeviceInfo } from "../types/network";

export function useNetworkSimulation(
  networkDevices: Record<string, DeviceInfo>,
) {
  const [inactiveDevices, setInactiveDevices] = useState<string[]>([]);

  const currentDevices = applyInactiveDevices(
    networkDevices,
    inactiveDevices,
  );

  const toggleDeviceStatus = (label: string) => {
    setInactiveDevices((previous) =>
      toggleInactiveDevice(previous, label),
    );
  };

  return {
    inactiveDevices,
    currentDevices,
    toggleDeviceStatus,
  };
}
