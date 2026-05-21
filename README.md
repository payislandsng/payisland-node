# PayIsland Node SDK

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
  environment: "sandbox",
});
```

## Sandbox vs Live

The SDK defaults to the sandbox API.

```ts
const sandbox = new PayIsland({
  secretKey: process.env.PAYISLAND_SECRET_KEY!,
  environment: "sandbox",
});

const live = new PayIsland({
  secretKey: process.env.PAYISLAND_SECRET_KEY!,
  environment: "live",
});
```

Base URLs:

- Sandbox: `https://sandbox-api.payislands.com`
- Live: `https://api.payislands.com`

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
  amount: 5000,
  currency: "NGN",
  reference: "pi_123456789",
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
```

## Verify Transaction

```ts
const response = await payisland.transactions.verify("pi_123456789");

console.log(response.data.status);
```

## Webhook Verification

Verify webhook payloads with the raw request body and the value from the
`x-payisland-signature` header.

```ts
const isValid = payisland.webhooks.verifySignature({
  payload: rawBody,
  signature: req.headers["x-payisland-signature"] as string,
  secret: process.env.PAYISLAND_WEBHOOK_SECRET!,
});

if (!isValid) {
  throw new Error("Invalid PayIsland webhook signature");
}
```

## Error Handling

API errors are converted into `PayIslandApiError`.

```ts
import { PayIslandApiError } from "@payisland/payisland-node";

try {
  await payisland.transactions.verify("pi_123456789");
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
PAYISLAND_ENVIRONMENT=sandbox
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
