import type { DeviceInfo } from "../types/network";

export const devices: Record<string, DeviceInfo> = {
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

export function getDeviceInfo(label: string): DeviceInfo | null {
  return devices[label] ?? null;
}
