import { PayIsland } from "@payisland/payisland-node";

const payisland = new PayIsland({
  secretKey: process.env.PAYISLAND_SECRET_KEY!,
  environment: "sandbox",
});

async function main() {
  const reference = process.argv[2];

  if (!reference) {
    throw new Error("Usage: tsx examples/verify-payment.ts <reference>");
  }

  const response = await payisland.transactions.verify(reference);
  console.log(response.data);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
