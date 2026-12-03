import type { Connection } from "../types/network";

export const connections: Connection[] = [
  { source: "ROUTER", target: "SWITCH" },
  { source: "SWITCH", target: "PC-01" },
  { source: "SWITCH", target: "PC-02" },
];
