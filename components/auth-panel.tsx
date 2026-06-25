"use client";

import { Mail, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AuthPanel({ title }: { title: string }) {
  return (
    <Card className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-petrol-green">Secure access</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">{title}</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3">
          <Smartphone className="h-5 w-5 text-petrol-green" />
          <input className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/36" placeholder="+91 phone number" />
        </label>
        <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3">
          <Mail className="h-5 w-5 text-petrol-blue" />
          <input className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/36" placeholder="email address" />
        </label>
      </div>
      <Button variant="ghost" className="w-full">Send demo OTP</Button>
    </Card>
  );
}
