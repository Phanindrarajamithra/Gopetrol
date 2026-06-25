"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Bike, UserRound } from "lucide-react";
import { Brand } from "@/components/brand";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="min-h-screen overflow-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="flex flex-col gap-4 rounded-[32px] border border-white/10 bg-white/[0.045] p-4 backdrop-blur-2xl sm:flex-row sm:items-center sm:justify-between">
          <Brand />
          <nav className="grid grid-cols-2 gap-2 rounded-full border border-white/10 bg-black/20 p-1">
            <Link
              href="/customer"
              className={cn(
                "flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white/64 transition",
                pathname.startsWith("/customer") && "bg-white text-petrol-navy"
              )}
            >
              <UserRound className="h-4 w-4" />
              Customer
            </Link>
            <Link
              href="/partner"
              className={cn(
                "flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white/64 transition",
                pathname.startsWith("/partner") && "bg-petrol-blue text-petrol-navy"
              )}
            >
              <Bike className="h-4 w-4" />
              Partner
            </Link>
          </nav>
        </header>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </div>
    </main>
  );
}
