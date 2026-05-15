import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, Flame, Wind, CheckCircle } from "lucide-react";

interface Alert {
  id: string;
  type: "fire" | "smoke" | "clear";
  message: string;
  timestamp: string;
}

interface AlertPanelProps {
  alerts: Alert[];
}

export const AlertPanel = ({ alerts }: AlertPanelProps) => {
  return (
    <Card className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-mono text-sm text-muted-foreground">ALERT LOG</h3>
        <Badge variant="outline" className="font-mono">
          {alerts.length} EVENTS
        </Badge>
      </div>
      
      <ScrollArea className="flex-1 -mx-2 px-2">
        <div className="space-y-2">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg border-l-4 flex items-start gap-3 ${
                alert.type === "fire"
                  ? "bg-fire/10 border-fire"
                  : alert.type === "smoke"
                  ? "bg-smoke/10 border-smoke"
                  : "bg-safe/10 border-safe"
              }`}
            >
              {alert.type === "fire" && <Flame className="h-4 w-4 text-fire mt-0.5 flex-shrink-0" />}
              {alert.type === "smoke" && <Wind className="h-4 w-4 text-smoke mt-0.5 flex-shrink-0" />}
              {alert.type === "clear" && <CheckCircle className="h-4 w-4 text-safe mt-0.5 flex-shrink-0" />}
              
              <div className="flex-1 min-w-0">
                <div className="text-xs font-mono text-muted-foreground mb-1">
                  {alert.timestamp}
                </div>
                <div className="text-sm font-medium">{alert.message}</div>
              </div>
            </div>
          ))}
          
          {alerts.length === 0 && (
            <div className="text-center py-8 text-muted-foreground font-mono text-sm">
              No alerts recorded
            </div>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
};
