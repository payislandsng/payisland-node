# PayIsland Node SDK

![CI](https://github.com/payislandsng/payisland-node/actions/workflows/ci.yml/badge.svg)

Official Node.js/TypeScript SDK for integrating with PayIsland payment APIs.

## Installation

```bash
npm install @payisland/payisland-node
```

## Initialization

```ts
import { PayIsland } from "@payisland/payisland-node";

const payisland = new PayIsland({
  secretKey: process.env.PAYISLAND_SECRET_KEY!,
});
```

## Test vs Live Mode

PayIsland uses the same API base URL for test and live traffic:

```text
https://ags.payislands.com
```

Use a test key for sandbox behavior and a live key for production behavior. The
SDK does not need an environment flag because PayIsland detects the mode from
the key.

You can override `baseURL` for local development or testing:

```ts
const payisland = new PayIsland({
  secretKey: "sk_test_xxxxxxxxxxxxx",
  baseURL: "http://localhost:3000",
});
```

## Initialize Transaction

```ts
const response = await payisland.transactions.initialize({
  callback_url: "https://example.com/webhooks/payislands",
  payment_item_id: "3",
  transaction_reference: "order_123",
  channel: "card",
  amount: "1000",
  customer_info: {
    email: "ada@example.com",
    phone_number: "08011112222",
    first_name: "Ada",
    last_name: "Lovelace",
  },
});

console.log(response.data.authorization_url);
```

This calls:

```text
POST /api/v1/transactions/in/initialize
```

## Verify Transaction

```ts
const response = await payisland.transactions.verify("PISL2509280000000238");

console.log(response.data.payment_status);
```

This calls:

```text
GET /api/v1/transactions/in/check-transaction-status/{reference}
```

## Webhooks

PayIslands webhook payloads include the transaction `reference`. After receiving
a webhook, verify the transaction with PayIslands before fulfilling the order.

```ts
const verification = await payisland.transactions.verify(webhook.reference);

if (verification.data.payment_status !== "paid") {
  throw new Error("Payment has not been confirmed");
}
```

If your account is configured with webhook signatures, you can verify an HMAC
SHA256 signature with the raw request body:

```ts
const hasValidSignature = payisland.webhooks.verifySignature({
  payload: rawBody,
  signature: req.headers["x-payisland-signature"] as string,
  secret: process.env.PAYISLAND_WEBHOOK_SECRET!,
});
```

## Error Handling

API errors are converted into `PayIslandApiError`.

```ts
import { PayIslandApiError } from "@payisland/payisland-node";

try {
  await payisland.transactions.verify("PISL2509280000000238");
} catch (error) {
  if (error instanceof PayIslandApiError) {
    console.error(error.message);
    console.error(error.statusCode);
    console.error(error.code);
    console.error(error.data);
  }

  throw error;
}
```

## Environment Variables

```bash
PAYISLAND_SECRET_KEY=sk_test_xxxxxxxxxxxxx
PAYISLAND_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
```

## Development

```bash
npm install
npm run build
npm test
npm run lint
npm run format
```

## License

MIT
