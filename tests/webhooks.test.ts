import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { PayIsland } from "../src/index.js";

const payisland = new PayIsland({ secretKey: "sk_test_123" });

describe("webhook signature verification", () => {
  it("returns true for a valid signature", () => {
    const payload = JSON.stringify({ event: "transaction.successful" });
    const secret = "whsec_test";
    const signature = createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    expect(
      payisland.webhooks.verifySignature({ payload, signature, secret }),
    ).toBe(true);
  });

  it("returns false for an invalid signature", () => {
    const payload = JSON.stringify({ event: "transaction.successful" });
    const secret = "whsec_test";

    expect(
      payisland.webhooks.verifySignature({
        payload,
        signature: "0".repeat(64),
        secret,
      }),
    ).toBe(false);
  });

  it("returns false for a mismatched signature length", () => {
    const payload = Buffer.from(
      JSON.stringify({ event: "transaction.successful" }),
    );
    const secret = "whsec_test";

    expect(
      payisland.webhooks.verifySignature({
        payload,
        signature: "short",
        secret,
      }),
    ).toBe(false);
  });
});
