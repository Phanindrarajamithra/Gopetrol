import { MapPin, Navigation, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

type MockMapProps = {
  mode?: "customer" | "route";
  className?: string;
};

export function MockMap({ mode = "customer", className }: MockMapProps) {
  return (
    <div className={cn("map-grid relative min-h-[260px] overflow-hidden rounded-[28px] border border-white/10 bg-[#071522]", className)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_28%,rgba(0,200,83,0.2),transparent_16rem),radial-gradient(circle_at_70%_65%,rgba(0,176,255,0.18),transparent_15rem)]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M12 76 C 24 54, 39 64, 48 41 S 73 32, 88 18" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.6" strokeDasharray="4 4" />
        <path d="M14 78 C 27 58, 41 64, 50 42 S 74 34, 88 20" fill="none" stroke={mode === "route" ? "#00B0FF" : "#00C853"} strokeWidth="2.8" strokeLinecap="round" />
      </svg>
      <div className="absolute left-[12%] top-[68%] flex h-11 w-11 items-center justify-center rounded-2xl bg-petrol-green text-[#03120a] shadow-glow">
        <Truck className="h-5 w-5" />
      </div>
      <div className="absolute right-[10%] top-[14%] flex h-11 w-11 items-center justify-center rounded-2xl bg-petrol-blue text-[#03111b] shadow-blueglow">
        <MapPin className="h-5 w-5" />
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 p-3 backdrop-blur-xl">
        <div>
          <p className="text-xs text-white/48">Live ETA</p>
          <p className="text-lg font-bold text-white">{mode === "route" ? "12 min" : "18 min"}</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-white/[0.08] px-3 py-2 text-xs font-semibold text-white">
          <Navigation className="h-4 w-4 text-petrol-blue" />
          {mode === "route" ? "Route active" : "Pinned location"}
        </div>
      </div>
    </div>
  );
}
