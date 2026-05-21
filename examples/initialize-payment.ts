import { PayIsland } from "@payisland/payisland-node";

const payisland = new PayIsland({
  secretKey: process.env.PAYISLAND_SECRET_KEY!,
  environment: "sandbox",
});

async function main() {
  const response = await payisland.transactions.initialize({
    amount: 5000,
    currency: "NGN",
    reference: `pi_${Date.now()}`,
    description: "Demo payment",
    callbackUrl: "https://example.com/payments/callback",
    customer: {
      name: "Ada Lovelace",
      email: "ada@example.com",
      phone: "+2348012345678",
    },
    metadata: {
      orderId: "order_123",
    },
  });

  console.log(response.data.authorizationUrl ?? response.data.paymentUrl);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
