import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Radio, Battery, Wifi } from "lucide-react";

interface DroneStatusProps {
  connected: boolean;
  battery: number;
  signalStrength: number;
}

export const DroneStatus = ({ connected, battery, signalStrength }: DroneStatusProps) => {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-4">
        {/* Connection Status */}
        <div className="flex items-center gap-2">
          <Radio className={`h-4 w-4 ${connected ? "text-safe animate-pulse-slow" : "text-muted-foreground"}`} />
          <div>
            <div className="text-xs text-muted-foreground font-mono">STATUS</div>
            <Badge variant={connected ? "default" : "secondary"} className="font-mono mt-1">
              {connected ? "ONLINE" : "OFFLINE"}
            </Badge>
          </div>
        </div>
        
        {/* Battery Level */}
        <div className="flex items-center gap-2">
          <Battery className={`h-4 w-4 ${
            battery > 30 ? "text-safe" : battery > 15 ? "text-smoke" : "text-fire"
          }`} />
          <div>
            <div className="text-xs text-muted-foreground font-mono">BATTERY</div>
            <div className={`text-sm font-mono font-bold mt-0.5 ${
              battery > 30 ? "text-safe" : battery > 15 ? "text-smoke" : "text-fire"
            }`}>
              {battery}%
            </div>
          </div>
        </div>
        
        {/* Signal Strength */}
        <div className="flex items-center gap-2">
          <Wifi className={`h-4 w-4 ${
            signalStrength > 70 ? "text-safe" : signalStrength > 40 ? "text-smoke" : "text-fire"
          }`} />
          <div>
            <div className="text-xs text-muted-foreground font-mono">SIGNAL</div>
            <div className={`text-sm font-mono font-bold mt-0.5 ${
              signalStrength > 70 ? "text-safe" : signalStrength > 40 ? "text-smoke" : "text-fire"
            }`}>
              {signalStrength}%
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
