import { PayIsland } from "@payisland/payisland-node";

const payisland = new PayIsland({
  secretKey: process.env.PAYISLAND_SECRET_KEY!,
});

const webhookPayload = {
  reference: "PISL2408200000000035",
  amount: "3000",
  amount_paid: "3051",
  payment_status: "paid",
  payment_channel: "card",
  paid_at: "2024-08-20T11:43:57.000Z",
  payment_name: "Abc Sample",
  payment_item_id: 1,
  meta_data: null,
};

const verification = await payisland.transactions.verify(
  webhookPayload.reference,
);

if (verification.data.payment_status !== "paid") {
  throw new Error("Payment has not been confirmed by PayIslands verification");
}

const rawPayload = JSON.stringify(webhookPayload);
const hasValidSignature = payisland.webhooks.verifySignature({
  payload: rawPayload,
  signature: process.env.PAYISLAND_SIGNATURE_HEADER ?? "",
  secret: process.env.PAYISLAND_WEBHOOK_SECRET ?? "",
});

console.log({ verified: true, hasValidSignature });
