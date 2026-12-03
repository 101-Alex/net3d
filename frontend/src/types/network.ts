export type Position = [number, number, number];

export interface DeviceProps {
  position: Position;
  label: string;
  onSelect: (label: string) => void;
  selected: boolean;
}

export interface DeviceInfo {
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

export interface Connection {
  source: string;
  target: string;
}
