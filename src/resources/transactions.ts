import type { AxiosInstance } from "axios";
import type {
  InitializeTransactionRequest,
  InitializeTransactionResponse,
  PayIslandResponse,
  VerifyTransactionResponse,
} from "../types.js";

export class TransactionsResource {
  constructor(private readonly httpClient: AxiosInstance) {}

  async initialize(
    payload: InitializeTransactionRequest,
  ): Promise<PayIslandResponse<InitializeTransactionResponse>> {
    const response = await this.httpClient.post<
      PayIslandResponse<InitializeTransactionResponse>
    >("/api/v1/transactions/in/initialize", payload);

    return response.data;
  }

  async verify(
    reference: string,
  ): Promise<PayIslandResponse<VerifyTransactionResponse>> {
    const encodedReference = encodeURIComponent(reference);
    const response = await this.httpClient.get<
      PayIslandResponse<VerifyTransactionResponse>
    >(`/api/v1/transactions/in/check-transaction-status/${encodedReference}`);

    return response.data;
  }
}
