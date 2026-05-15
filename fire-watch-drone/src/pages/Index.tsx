import { useState, useEffect } from "react";
import { VideoFeed } from "@/components/VideoFeed";
import { DetectionStatus } from "@/components/DetectionStatus";
import { FrameMetadata } from "@/components/FrameMetadata";
import { AlertPanel } from "@/components/AlertPanel";
import { DroneStatus } from "@/components/DroneStatus";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const [fireDetected, setFireDetected] = useState(false);
  const [smokeDetected, setSmokeDetected] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [alerts, setAlerts] = useState<
    Array<{
      id: string;
      type: "fire" | "smoke" | "clear";
      message: string;
      timestamp: string;
    }>
  >([]);

  // Mock telemetry data (replace with actual drone data)
  const [telemetry] = useState({
    latitude: 37.7749,
    longitude: -122.4194,
    altitude: 150,
    frameRate: 30,
  });

  const [droneStatus] = useState({
    connected: true,
    battery: 78,
    signalStrength: 85,
  });

  // Simulate detection changes (replace with actual backend detection logic)
  useEffect(() => {
    const interval = setInterval(() => {
      const random = Math.random();

      if (random > 0.95) {
        // Fire detected
        setFireDetected(true);
        setSmokeDetected(false);
        setConfidence(Math.floor(85 + Math.random() * 15));

        const newAlert = {
          id: Date.now().toString(),
          type: "fire" as const,
          message: "CRITICAL: Fire detected in sector 4-B",
          timestamp: new Date().toLocaleTimeString(),
        };

        setAlerts((prev) => [newAlert, ...prev].slice(0, 20));

        toast({
          variant: "destructive",
          title: "🔥 FIRE DETECTED",
          description: "High confidence fire detection in current frame",
        });
      } else if (random > 0.85) {
        // Smoke detected
        setFireDetected(false);
        setSmokeDetected(true);
        setConfidence(Math.floor(70 + Math.random() * 20));

        const newAlert = {
          id: Date.now().toString(),
          type: "smoke" as const,
          message: "WARNING: Smoke detected in sector 4-B",
          timestamp: new Date().toLocaleTimeString(),
        };

        setAlerts((prev) => [newAlert, ...prev].slice(0, 20));

        toast({
          title: "⚠️ SMOKE DETECTED",
          description: "Smoke patterns identified in current frame",
        });
      } else if (fireDetected || smokeDetected) {
        // All clear
        setFireDetected(false);
        setSmokeDetected(false);
        setConfidence(0);

        const newAlert = {
          id: Date.now().toString(),
          type: "clear" as const,
          message: "All clear - No threats detected",
          timestamp: new Date().toLocaleTimeString(),
        };

        setAlerts((prev) => [newAlert, ...prev].slice(0, 20));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [fireDetected, smokeDetected, toast]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* 🔹 Header */}
        <header className="border-b border-border pb-4">
          <h1 className="text-3xl font-bold font-mono tracking-tight">
            <span className="text-tech">FOREST FIRE</span>
            <span className="text-foreground"> DETECTION SYSTEM</span>
          </h1>
          <p className="text-muted-foreground font-mono text-sm mt-1">
            Real-time drone monitoring and threat detection
          </p>
        </header>

        {/* 🔹 Drone Status */}
        <DroneStatus
          connected={droneStatus.connected}
          battery={droneStatus.battery}
          signalStrength={droneStatus.signalStrength}
        />

        {/* 🔹 Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Video & Detection */}
          <div className="lg:col-span-2 space-y-6">
            <VideoFeed />
            <DetectionStatus
              fireDetected={fireDetected}
              smokeDetected={smokeDetected}
              confidence={confidence}
            />
          </div>

          {/* Right Column - Metadata & Alerts */}
          <div className="space-y-6">
            <FrameMetadata
              latitude={telemetry.latitude}
              longitude={telemetry.longitude}
              altitude={telemetry.altitude}
              timestamp={new Date().toLocaleString()}
              frameRate={telemetry.frameRate}
            />
            <div className="h-[400px]">
              <AlertPanel alerts={alerts} />
            </div>
          </div>
        </div>

        {/* 🔹 Graph Section (Added) */}
        <div className="mt-10 bg-card p-6 rounded-2xl shadow-md text-center border border-border">
          <h2 className="text-xl font-semibold mb-4 text-foreground font-mono">
            Fire Detection Analytics
          </h2>
          <p className="text-muted-foreground text-sm mb-4 font-mono">
            Statistical summary of fire and smoke detections (collected data)
          </p>
          <img
            src="district-wise.jpg" // ✅ Place your image inside 'public/graph.png'
            alt="Fire Detection Graph"
            className="rounded-xl w-full max-w-4xl mx-auto border border-border transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
};

export default Index;
