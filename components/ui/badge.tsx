import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "green" | "blue" | "white" | "amber";
  className?: string;
};

export function Badge({ children, tone = "green", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        tone === "green" && "border-petrol-green/30 bg-petrol-green/12 text-green-100",
        tone === "blue" && "border-petrol-blue/30 bg-petrol-blue/12 text-sky-100",
        tone === "white" && "border-white/12 bg-white/[0.07] text-white",
        tone === "amber" && "border-amber-300/30 bg-amber-300/12 text-amber-100",
        className
      )}
    >
      {children}
    </span>
  );
}
