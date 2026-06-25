"use client";

import { motion } from "framer-motion";
import { CheckCircle2, CreditCard, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type PaymentModalProps = {
  open: boolean;
  onClose: () => void;
  amount: number;
};

export function PaymentModal({ open, onClose, amount }: PaymentModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center">
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card className="relative overflow-hidden">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-white/70"
            aria-label="Close payment modal"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-3xl bg-petrol-blue text-[#03111b] shadow-blueglow">
            <CreditCard className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-petrol-blue">Simulated checkout</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">Pay ${amount.toFixed(2)}</h2>
          <p className="mt-3 text-sm leading-6 text-white/58">
            Razorpay or Stripe can be wired here. This demo completes instantly and returns a successful payment intent.
          </p>
          <div className="my-6 space-y-3">
            {["Visa ending 4242", "UPI Autopay", "Corporate fuel wallet"].map((method, index) => (
              <div key={method} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-petrol-green" />
                  <span className="text-sm font-semibold text-white">{method}</span>
                </div>
                {index === 0 && <CheckCircle2 className="h-5 w-5 text-petrol-green" />}
              </div>
            ))}
          </div>
          <Button className="w-full" size="lg" onClick={onClose}>
            Complete payment
          </Button>
        </Card>
      </motion.div>
    </div>
  );
}
