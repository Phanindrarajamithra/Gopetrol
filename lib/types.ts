export type FuelType = "Petrol" | "Diesel";
export type OrderStatus = "Pending" | "Accepted" | "On the way" | "Delivered";
export type PaymentMethod = "COD" | "Online";

export type Order = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  distance: string;
  eta: string;
  fuelType: FuelType;
  litres: number;
  price: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  partner?: string;
  vehicle?: string;
  earnings: number;
  coordinates: {
    pickup: [number, number];
    dropoff: [number, number];
  };
};

export type WalletEntry = {
  label: string;
  amount: number;
  date: string;
};
