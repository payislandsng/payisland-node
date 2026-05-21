export type PayIslandEnvironment = "sandbox" | "live";

export interface PayIslandConfig {
  secretKey: string;
  environment?: PayIslandEnvironment;
  baseURL?: string;
  timeout?: number;
}

export interface PayIslandResponse<T> {
  status: boolean;
  message: string;
  data: T;
}

export interface Customer {
  name?: string;
  email: string;
  phone?: string;
}

export interface InitializeTransactionRequest {
  amount: number;
  currency?: "NGN";
  reference: string;
  description?: string;
  callbackUrl?: string;
  customer: Customer;
  metadata?: Record<string, unknown>;
}

export interface InitializeTransactionResponse {
  reference: string;
  authorizationUrl?: string;
  paymentUrl?: string;
  accessCode?: string;
}

export interface VerifyTransactionResponse {
  reference: string;
  status: "pending" | "successful" | "failed" | "reversed";
  amount: number;
  currency: string;
  paidAt?: string;
  channel?: string;
  customer?: Customer;
  metadata?: Record<string, unknown>;
}

export interface VerifyWebhookSignatureParams {
  payload: string | Buffer;
  signature: string;
  secret: string;
}
