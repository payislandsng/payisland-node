import { PayIsland } from "@payisland/payisland-node";

const payisland = new PayIsland({
  secretKey: process.env.PAYISLAND_SECRET_KEY!,
  environment: "sandbox",
});

const rawPayload = JSON.stringify({
  event: "transaction.successful",
  data: {
    reference: "pi_123456789",
  },
});

const isValid = payisland.webhooks.verifySignature({
  payload: rawPayload,
  signature: process.env.PAYISLAND_SIGNATURE_HEADER ?? "",
  secret: process.env.PAYISLAND_WEBHOOK_SECRET!,
});

console.log({ isValid });
