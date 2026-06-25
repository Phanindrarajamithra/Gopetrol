import { PrismaClient, Role, FuelType, PaymentMethod, OrderStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const customer = await prisma.user.upsert({
    where: { phone: "+919876543210" },
    update: {},
    create: {
      name: "Aarav Mehta",
      email: "aarav@gopetrol.demo",
      phone: "+919876543210",
      role: Role.CUSTOMER
    }
  });

  const partner = await prisma.user.upsert({
    where: { phone: "+919000045678" },
    update: {},
    create: {
      name: "Rohan",
      email: "rohan@gopetrol.demo",
      phone: "+919000045678",
      role: Role.PARTNER,
      wallet: {
        create: { balance: 128.4 }
      }
    }
  });

  await prisma.order.upsert({
    where: { code: "GP-1048" },
    update: {},
    create: {
      code: "GP-1048",
      customerId: customer.id,
      partnerId: partner.id,
      address: "Skyline Towers, Jubilee Hills",
      fuelType: FuelType.PETROL,
      litres: 24,
      price: 34.08,
      paymentMethod: PaymentMethod.ONLINE,
      status: OrderStatus.ON_THE_WAY,
      etaMinutes: 18
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
