import { describe, expect, it } from "vitest";
import type { AxiosInstance } from "axios";
import { TransactionsResource } from "../src/resources/transactions.js";
import type { InitializeTransactionRequest } from "../src/index.js";

describe("TransactionsResource", () => {
  it("initializes transactions using the documented endpoint and payload", async () => {
    const payload: InitializeTransactionRequest = {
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
    };
    const calls: unknown[] = [];
    const resource = new TransactionsResource({
      post: async (url: string, body: unknown) => {
        calls.push([url, body]);
        return {
          data: {
            status: true,
            message: "transaction generated successfully",
            data: {
              payment_status: "pending",
              authorization_url:
                "https://checkout.payislands.com/?reference=PISL123",
              amount: "1000",
              amount_to_be_paid: 1017,
              transaction_fee: "17",
              reference: "PISL123",
              client_reference: "order_123",
            },
            statusCode: 200,
          },
        };
      },
    } as unknown as AxiosInstance);

    const response = await resource.initialize(payload);

    expect(calls).toEqual([["/api/v1/transactions/in/initialize", payload]]);
    expect(response.data.reference).toBe("PISL123");
  });

  it("verifies transactions using the documented endpoint", async () => {
    const calls: string[] = [];
    const resource = new TransactionsResource({
      get: async (url: string) => {
        calls.push(url);
        return {
          data: {
            status: true,
            message: "",
            data: {
              reference: "PISL2509280000000238",
              payment_status: "paid",
              amount: "1000",
            },
            statusCode: 200,
          },
        };
      },
    } as unknown as AxiosInstance);

    const response = await resource.verify("PISL2509280000000238");

    expect(calls).toEqual([
      "/api/v1/transactions/in/check-transaction-status/PISL2509280000000238",
    ]);
    expect(response.data.payment_status).toBe("paid");
  });
});
