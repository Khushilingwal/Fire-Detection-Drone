import { Card } from "@/components/ui/card";

export const VideoFeed = () => {
  return (
    <Card className="relative aspect-video overflow-hidden border-2">
      {/* 🔴 Live video stream */}
      <img
        src="http://127.0.0.1:8000/video_feed"
        alt="Live Feed"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay grid for targeting */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="h-full w-full grid grid-cols-3 grid-rows-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="border border-primary/30" />
          ))}
        </div>
      </div>
    </Card>
  );
};
