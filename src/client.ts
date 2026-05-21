import axios, { type AxiosInstance } from "axios";
import { PayIslandApiError, toPayIslandApiError } from "./errors.js";
import { TransactionsResource } from "./resources/transactions.js";
import { WebhooksResource } from "./resources/webhooks.js";
import type { PayIslandConfig } from "./types.js";

const DEFAULT_BASE_URL = "https://ags.payislands.com";

export class PayIsland {
  public readonly baseURL: string;
  public readonly transactions: TransactionsResource;
  public readonly webhooks: WebhooksResource;

  private readonly httpClient: AxiosInstance;

  constructor(config: PayIslandConfig) {
    if (!config.secretKey?.trim()) {
      throw new PayIslandApiError("PayIsland secretKey is required");
    }

    // PayIsland uses one API base URL. Sandbox/live mode is determined by the
    // provided API key, and baseURL exists only for internal/local test overrides.
    this.baseURL = config.baseURL ?? DEFAULT_BASE_URL;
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
