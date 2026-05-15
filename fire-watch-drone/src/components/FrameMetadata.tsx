import { Card } from "@/components/ui/card";
import { MapPin, Gauge, Clock } from "lucide-react";

interface FrameMetadataProps {
  latitude: number;
  longitude: number;
  altitude: number;
  timestamp: string;
  frameRate: number;
}

export const FrameMetadata = ({ 
  latitude, 
  longitude, 
  altitude, 
  timestamp, 
  frameRate 
}: FrameMetadataProps) => {
  return (
    <Card className="p-6 space-y-4">
      <h3 className="font-mono text-sm text-muted-foreground">TELEMETRY DATA</h3>
      
      <div className="space-y-3">
        {/* Coordinates */}
        <div className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
          <MapPin className="h-4 w-4 text-tech mt-0.5" />
          <div className="flex-1 space-y-1">
            <div className="text-xs text-muted-foreground font-mono">COORDINATES</div>
            <div className="font-mono text-sm">
              <div>LAT: {latitude.toFixed(6)}°</div>
              <div>LON: {longitude.toFixed(6)}°</div>
            </div>
          </div>
        </div>
        
        {/* Altitude */}
        <div className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
          <Gauge className="h-4 w-4 text-tech mt-0.5" />
          <div className="flex-1 space-y-1">
            <div className="text-xs text-muted-foreground font-mono">ALTITUDE</div>
            <div className="font-mono text-sm font-bold">{altitude}m MSL</div>
          </div>
        </div>
        
        {/* Timestamp */}
        <div className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
          <Clock className="h-4 w-4 text-tech mt-0.5" />
          <div className="flex-1 space-y-1">
            <div className="text-xs text-muted-foreground font-mono">TIMESTAMP</div>
            <div className="font-mono text-sm">{timestamp}</div>
          </div>
        </div>
        
        {/* Frame Rate */}
        <div className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
          <div className="text-xs text-muted-foreground font-mono">FRAME RATE</div>
          <div className="font-mono text-sm font-bold text-tech">{frameRate} FPS</div>
        </div>
      </div>
    </Card>
  );
};
