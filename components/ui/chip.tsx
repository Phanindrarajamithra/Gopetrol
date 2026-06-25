import { cn } from "@/lib/utils";

type ChipProps = {
  active?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
  tone?: "green" | "blue";
};

export function Chip({ active, icon, children, onClick, tone = "green" }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex h-12 items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold transition",
        active
          ? tone === "green"
            ? "border-petrol-green/70 bg-petrol-green text-[#021107] shadow-glow"
            : "border-petrol-blue/70 bg-petrol-blue text-[#02111b] shadow-blueglow"
          : "border-white/12 bg-white/[0.06] text-white/76 hover:bg-white/[0.1]"
      )}
    >
      {icon}
      {children}
    </button>
  );
}
