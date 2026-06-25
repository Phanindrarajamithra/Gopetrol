"use client";

import { create } from "zustand";
import type { FuelType, PaymentMethod } from "@/lib/types";

type DemoState = {
  role: "customer" | "partner";
  fuelType: FuelType;
  litres: number;
  paymentMethod: PaymentMethod;
  setRole: (role: "customer" | "partner") => void;
  setFuelType: (fuelType: FuelType) => void;
  setLitres: (litres: number) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
};

export const useDemoStore = create<DemoState>((set) => ({
  role: "customer",
  fuelType: "Petrol",
  litres: 24,
  paymentMethod: "Online",
  setRole: (role) => set({ role }),
  setFuelType: (fuelType) => set({ fuelType }),
  setLitres: (litres) => set({ litres }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod })
}));
