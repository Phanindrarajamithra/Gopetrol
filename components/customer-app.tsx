"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock3, CreditCard, Fuel, History, MapPin, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { AuthPanel } from "@/components/auth-panel";
import { MockMap } from "@/components/mock-map";
import { PaymentModal } from "@/components/payment-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { orders, fuelPrices } from "@/lib/data";
import { useDemoStore } from "@/lib/store";
import { currency } from "@/lib/utils";

export function CustomerApp() {
  const [showPayment, setShowPayment] = useState(false);
  const { fuelType, litres, paymentMethod, setFuelType, setLitres, setPaymentMethod } = useDemoStore();
  const total = useMemo(() => litres * fuelPrices[fuelType], [fuelType, litres]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="space-y-6">
        <AuthPanel title="Customer login / signup" />
        <Card className="overflow-hidden p-0">
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge tone="green">Customer App</Badge>
                <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">Order fuel in minutes.</h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-white/58">
                  Premium petrol and diesel delivery with live ETA, verified partners, and secure payment choices.
                </p>
              </div>
              <div className="hidden rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white/70 sm:block">
                ETA 18 min
              </div>
            </div>
          </div>
          <MockMap className="mx-5 mb-5" />
        </Card>
      </section>

      <section className="space-y-6">
        <Card className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-petrol-green">Home / Order screen</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">Build your order</h2>
            </div>
            <Fuel className="h-6 w-6 text-petrol-green" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Chip active={fuelType === "Petrol"} onClick={() => setFuelType("Petrol")} icon={<Fuel className="h-4 w-4" />}>
              Petrol
            </Chip>
            <Chip active={fuelType === "Diesel"} onClick={() => setFuelType("Diesel")} tone="blue" icon={<Fuel className="h-4 w-4" />}>
              Diesel
            </Chip>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-white/[0.055] p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/54">Quantity</span>
              <span className="text-3xl font-bold text-white">{litres} L</span>
            </div>
            <input
              type="range"
              min="5"
              max="80"
              value={litres}
              onChange={(event) => setLitres(Number(event.target.value))}
              className="mt-5 w-full accent-petrol-green"
            />
            <div className="mt-4 flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setLitres(Math.max(5, litres - 5))}>
                <Minus className="h-4 w-4" /> 5 L
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setLitres(Math.min(80, litres + 5))}>
                <Plus className="h-4 w-4" /> 5 L
              </Button>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-white/[0.055] p-4">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-petrol-blue" />
              <div>
                <p className="text-sm font-semibold text-white">Skyline Towers, Jubilee Hills</p>
                <p className="text-xs text-white/45">Live ETA 18 min · service fee included</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-petrol-blue">Payment screen</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">{currency(total)}</h2>
            </div>
            <CreditCard className="h-6 w-6 text-petrol-blue" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Chip active={paymentMethod === "COD"} onClick={() => setPaymentMethod("COD")} tone="blue">
              COD
            </Chip>
            <Chip active={paymentMethod === "Online"} onClick={() => setPaymentMethod("Online")}>
              Online
            </Chip>
          </div>
          <Button className="w-full" size="lg" onClick={() => setShowPayment(true)}>
            Pay Now
          </Button>
        </Card>
      </section>

      <section className="grid gap-6 lg:col-span-2 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-petrol-green">Order tracking</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">Partner is on the way</h2>
            </div>
            <Badge tone="blue">On the way</Badge>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              ["Driver", "Rohan"],
              ["Vehicle", "TS09 GP 1188"],
              ["ETA", "18 min"]
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                <p className="text-xs text-white/42">{label}</p>
                <p className="mt-1 text-sm font-bold text-white">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-petrol-green/20 bg-petrol-green/10 p-4">
            <ShieldCheck className="h-5 w-5 text-petrol-green" />
            <p className="text-sm text-white/72">Tamper-sealed delivery with digital proof and support handoff.</p>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <History className="h-5 w-5 text-petrol-blue" />
            <h2 className="text-2xl font-bold tracking-tight text-white">Order history</h2>
          </div>
          <div className="mt-5 space-y-3">
            {orders.map((order) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.055] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.07]">
                    {order.status === "Delivered" ? <ShieldCheck className="h-5 w-5 text-petrol-green" /> : <Truck className="h-5 w-5 text-petrol-blue" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{order.id}</p>
                    <p className="text-xs text-white/45">{order.fuelType} · {order.litres} L</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{currency(order.price)}</p>
                  <p className="flex items-center gap-1 text-xs text-white/42"><Clock3 className="h-3 w-3" /> {order.eta}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </section>

      <PaymentModal open={showPayment} onClose={() => setShowPayment(false)} amount={total} />
    </div>
  );
}
