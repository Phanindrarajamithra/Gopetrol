import { Fuel } from "lucide-react";

export function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-petrol-green text-[#04120a] shadow-glow">
        <Fuel className="h-5 w-5" />
      </div>
      <div>
        <p className="text-lg font-bold tracking-tight text-white">GoPetrol</p>
        <p className="text-xs text-white/48">Fuel delivered beautifully</p>
      </div>
    </div>
  );
}
