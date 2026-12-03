import { Line } from "@react-three/drei";
import type { Position } from "../../types/network";

interface ConnectionProps {
  start: Position;
  end: Position;
  highlighted?: boolean;
}

export function Connection({
  start,
  end,
  highlighted = false,
}: ConnectionProps) {
  return (
    <Line
      points={[start, end]}
      color={highlighted ? "#facc15" : "#22c55e"}
      lineWidth={highlighted ? 6 : 4}
    />
  );
}
