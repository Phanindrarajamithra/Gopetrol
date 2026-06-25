"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, CheckCircle2, DollarSign, Fuel, MapPin, Navigation, TrendingUp, Wallet, XCircle } from "lucide-react";
import { AuthPanel } from "@/components/auth-panel";
import { MockMap } from "@/components/mock-map";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { orders, walletEntries, weeklyEarnings } from "@/lib/data";
import { currency } from "@/lib/utils";

const detailItems = [
  { icon: Fuel, label: "Fuel" },
  { icon: MapPin, label: "Location" },
  { icon: DollarSign, label: "Earnings" },
  { icon: Navigation, label: "Distance" }
];

export function PartnerApp() {
  const [selectedOrder, setSelectedOrder] = useState(orders[1]);
  const [accepted, setAccepted] = useState(false);
  const max = Math.max(...weeklyEarnings);

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="space-y-6">
        <AuthPanel title="Partner login / signup" />
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <Badge tone="green">Available</Badge>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">Earn on every route.</h1>
              <p className="mt-3 text-sm leading-6 text-white/58">
                Accept nearby orders, navigate with confidence, and settle earnings in a modern wallet.
              </p>
            </div>
            <Wallet className="h-7 w-7 text-petrol-green" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-[24px] border border-white/10 bg-white/[0.055] p-4">
              <p className="text-xs text-white/45">Wallet</p>
              <p className="mt-1 text-3xl font-bold text-white">$128.40</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/[0.055] p-4">
              <p className="text-xs text-white/45">Today</p>
              <p className="mt-1 text-3xl font-bold text-white">7 jobs</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-white">Available orders</h2>
            <Badge tone="blue">{orders.length} live</Badge>
          </div>
          <div className="mt-5 space-y-3">
            {orders.map((order) => (
              <button
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className="w-full rounded-2xl border border-white/10 bg-white/[0.055] p-4 text-left transition hover:bg-white/[0.09]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">{order.id} · {order.customer}</p>
                    <p className="mt-1 text-xs text-white/45">{order.address}</p>
                  </div>
                  <Badge tone={order.fuelType === "Petrol" ? "green" : "blue"}>{order.fuelType}</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-white/55">{order.litres} L · {order.distance}</span>
                  <span className="font-bold text-petrol-green">{currency(order.earnings)}</span>
                </div>
              </button>
            ))}
          </div>
        </Card>
      </section>

      <section className="space-y-6">
        <Card>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-petrol-blue">Order detail</p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-white">{selectedOrder.id}</h2>
              <p className="mt-2 text-sm text-white/54">{selectedOrder.customer} · {selectedOrder.phone}</p>
            </div>
            <Badge tone={accepted ? "green" : "amber"}>{accepted ? "Accepted" : "Incoming Order"}</Badge>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {detailItems.map((item) => {
              const Icon = item.icon;
              const value =
                item.label === "Fuel"
                  ? `${selectedOrder.fuelType} · ${selectedOrder.litres} L`
                  : item.label === "Location"
                    ? selectedOrder.address
                    : item.label === "Earnings"
                      ? currency(selectedOrder.earnings)
                      : `${selectedOrder.distance} · ETA ${selectedOrder.eta}`;

              return (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                  <Icon className="mb-3 h-5 w-5 text-petrol-green" />
                  <p className="text-xs text-white/42">{item.label}</p>
                  <p className="mt-1 text-sm font-bold text-white">{value}</p>
              </div>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button variant="danger" size="lg" onClick={() => setAccepted(false)}>
              <XCircle className="h-5 w-5" /> Decline
            </Button>
            <Button size="lg" onClick={() => setAccepted(true)}>
              <CheckCircle2 className="h-5 w-5" /> Accept
            </Button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-petrol-blue">Navigation / route map</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">Optimized route</h2>
            </div>
            <Navigation className="h-6 w-6 text-petrol-blue" />
          </div>
          <MockMap mode="route" className="mt-5" />
        </Card>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <div className="flex items-center gap-3">
              <Camera className="h-5 w-5 text-petrol-green" />
              <h2 className="text-xl font-bold tracking-tight text-white">Delivery confirmation</h2>
            </div>
            <div className="mt-5 rounded-[24px] border border-dashed border-white/16 bg-white/[0.045] p-5 text-center">
              <Camera className="mx-auto h-8 w-8 text-white/44" />
              <p className="mt-3 text-sm font-semibold text-white">Upload proof photo</p>
              <p className="mt-1 text-xs text-white/42">Receipt, vehicle tank, or customer signature.</p>
            </div>
            <Button className="mt-4 w-full" variant="blue">
              Mark Delivered
            </Button>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-petrol-green">Earnings & wallet</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">$128.40</h2>
              </div>
              <TrendingUp className="h-6 w-6 text-petrol-green" />
            </div>
            <div className="mt-5 flex h-28 items-end gap-2">
              {weeklyEarnings.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${(value / max) * 100}%` }}
                  className="flex-1 rounded-t-xl bg-gradient-to-t from-petrol-green to-petrol-blue"
                />
              ))}
            </div>
            <div className="mt-5 space-y-2">
              {walletEntries.map((entry) => (
                <div key={entry.label} className="flex items-center justify-between text-sm">
                  <span className="text-white/55">{entry.label}</span>
                  <span className="font-bold text-white">{currency(entry.amount)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
