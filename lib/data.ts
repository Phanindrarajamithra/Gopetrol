import type { Order, WalletEntry } from "@/lib/types";

export const fuelPrices = {
  Petrol: 1.42,
  Diesel: 1.28
};

export const orders: Order[] = [
  {
    id: "GP-1048",
    customer: "Aarav Mehta",
    phone: "+91 98765 43210",
    address: "Skyline Towers, Jubilee Hills",
    distance: "3.8 km",
    eta: "18 min",
    fuelType: "Petrol",
    litres: 24,
    price: 34.08,
    paymentMethod: "Online",
    status: "On the way",
    partner: "Rohan",
    vehicle: "EV tanker van TS09 GP 1188",
    earnings: 7.2,
    coordinates: { pickup: [26, 68], dropoff: [72, 28] }
  },
  {
    id: "GP-1049",
    customer: "Maya Rao",
    phone: "+91 99887 22110",
    address: "Orion Business Park, Madhapur",
    distance: "2.1 km",
    eta: "12 min",
    fuelType: "Diesel",
    litres: 40,
    price: 51.2,
    paymentMethod: "COD",
    status: "Pending",
    earnings: 10.8,
    coordinates: { pickup: [18, 76], dropoff: [76, 34] }
  },
  {
    id: "GP-1050",
    customer: "Neel Shah",
    phone: "+91 90000 45678",
    address: "The Atrium Residences, Gachibowli",
    distance: "5.4 km",
    eta: "25 min",
    fuelType: "Petrol",
    litres: 18,
    price: 25.56,
    paymentMethod: "Online",
    status: "Accepted",
    partner: "Irfan",
    vehicle: "Mini tanker van TS07 GP 2041",
    earnings: 6.4,
    coordinates: { pickup: [24, 66], dropoff: [62, 20] }
  }
];

export const walletEntries: WalletEntry[] = [
  { label: "GP-1048 delivery", amount: 7.2, date: "Today" },
  { label: "Peak hour bonus", amount: 12, date: "Today" },
  { label: "GP-1042 delivery", amount: 8.6, date: "Yesterday" }
];

export const weeklyEarnings = [42, 58, 38, 74, 92, 68, 110];
