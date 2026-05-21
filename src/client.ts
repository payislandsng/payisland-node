import axios, { type AxiosInstance } from "axios";
import { PayIslandApiError, toPayIslandApiError } from "./errors.js";
import { TransactionsResource } from "./resources/transactions.js";
import { WebhooksResource } from "./resources/webhooks.js";
import type { PayIslandConfig, PayIslandEnvironment } from "./types.js";

const BASE_URLS: Record<PayIslandEnvironment, string> = {
  sandbox: "https://sandbox-api.payislands.com",
  live: "https://api.payislands.com",
};

export class PayIsland {
  public readonly baseURL: string;
  public readonly transactions: TransactionsResource;
  public readonly webhooks: WebhooksResource;

  private readonly httpClient: AxiosInstance;

  constructor(config: PayIslandConfig) {
    if (!config.secretKey?.trim()) {
      throw new PayIslandApiError("PayIsland secretKey is required");
    }

    const environment = config.environment ?? "sandbox";
    this.baseURL = config.baseURL ?? BASE_URLS[environment];
    this.httpClient = axios.create({
      baseURL: this.baseURL,
      timeout: config.timeout ?? 30_000,
      headers: {
        Authorization: `Bearer ${config.secretKey}`,
        "Content-Type": "application/json",
        "User-Agent": "@payisland/payisland-node",
      },
    });

    this.httpClient.interceptors.response.use(
      (response) => response,
      (error) => Promise.reject(toPayIslandApiError(error)),
    );

    this.transactions = new TransactionsResource(this.httpClient);
    this.webhooks = new WebhooksResource();
  }
}
