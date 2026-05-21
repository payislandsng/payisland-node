export interface PayIslandConfig {
  secretKey: string;
  baseURL?: string;
  timeout?: number;
}

export interface PayIslandResponse<T> {
  status: boolean;
  message: string;
  data: T;
  statusCode?: number;
}

export type TransactionChannel = "bank" | "card" | "bank-transfer";

export type PayIslandTransactionStatus =
  | "pending"
  | "paid"
  | "failed"
  | "cancelled"
  | "canceled"
  | "expired"
  | "reversed"
  | "unpaid";

export interface CustomerInfo {
  email: string;
  phone_number: string;
  first_name: string;
  last_name: string;
}

export interface SubaccountSplit {
  account_code: string;
  amount: number;
}

export interface InitializeTransactionRequest {
  callback_url: string;
  payment_item_id: string;
  transaction_reference: string;
  channel: TransactionChannel;
  amount: string;
  customer_info: CustomerInfo;
  subaccounts?: SubaccountSplit[];
}

export interface InitializeTransactionResponse {
  payment_status: PayIslandTransactionStatus;
  authorization_url: string | null;
  amount: string;
  amount_to_be_paid?: number | string;
  transaction_fee?: string;
  reference: string;
  client_reference?: string;
  account_name?: string;
  account_number?: string;
  bank_name?: string;
  expiry_date?: string;
  duration?: number | string;
  gateway_used?: string;
}

export interface VerifiedCustomer {
  id?: number;
  customer_tag?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone_number?: string;
}

export interface VerifiedBusiness {
  business_name?: string;
  [key: string]: unknown;
}

export interface VerifyTransactionResponse {
  reference: string;
  payment_status: PayIslandTransactionStatus;
  amount: string;
  payment_item?: Record<string, unknown>;
  customer?: VerifiedCustomer;
  business?: VerifiedBusiness;
  [key: string]: unknown;
}

export interface VerifyWebhookSignatureParams {
  payload: string | Buffer;
  signature: string;
  secret: string;
}
