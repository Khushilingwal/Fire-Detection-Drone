import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Flame, Wind } from "lucide-react";

interface DetectionStatusProps {
  fireDetected: boolean;
  smokeDetected: boolean;
  confidence: number;
}

export const DetectionStatus = ({ fireDetected, smokeDetected, confidence }: DetectionStatusProps) => {
  const status = fireDetected ? "fire" : smokeDetected ? "smoke" : "safe";
  
  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-sm text-muted-foreground">DETECTION STATUS</h3>
        {(fireDetected || smokeDetected) && (
          <div className="animate-ping-slow">
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </div>
        )}
      </div>
      
      <div className="space-y-3">
        {/* Fire Detection */}
        <div className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
          fireDetected 
            ? "border-fire bg-fire/10 shadow-glow-fire" 
            : "border-border bg-secondary/50"
        }`}>
          <div className="flex items-center gap-3">
            <Flame className={`h-5 w-5 ${fireDetected ? "text-fire animate-pulse-slow" : "text-muted-foreground"}`} />
            <span className="font-mono text-sm font-medium">FIRE</span>
          </div>
          <Badge variant={fireDetected ? "destructive" : "secondary"} className="font-mono">
            {fireDetected ? "DETECTED" : "CLEAR"}
          </Badge>
        </div>
        
        {/* Smoke Detection */}
        <div className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
          smokeDetected 
            ? "border-smoke bg-smoke/10 shadow-glow-smoke" 
            : "border-border bg-secondary/50"
        }`}>
          <div className="flex items-center gap-3">
            <Wind className={`h-5 w-5 ${smokeDetected ? "text-smoke animate-pulse-slow" : "text-muted-foreground"}`} />
            <span className="font-mono text-sm font-medium">SMOKE</span>
          </div>
          <Badge variant={smokeDetected ? "destructive" : "secondary"} className="font-mono">
            {smokeDetected ? "DETECTED" : "CLEAR"}
          </Badge>
        </div>
      </div>
      
      {/* Confidence Level */}
      {(fireDetected || smokeDetected) && (
        <div className="pt-3 border-t">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-mono text-muted-foreground">CONFIDENCE</span>
            <span className="text-xs font-mono text-foreground font-bold">{confidence}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${
                status === "fire" ? "bg-fire" : "bg-smoke"
              }`}
              style={{ width: `${confidence}%` }}
            />
          </div>
        </div>
      )}
    </Card>
  );
};
