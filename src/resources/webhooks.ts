import { verifyHmacSha256Signature } from "../utils/crypto.js";
import type { VerifyWebhookSignatureParams } from "../types.js";

export class WebhooksResource {
  verifySignature({
    payload,
    signature,
    secret,
  }: VerifyWebhookSignatureParams): boolean {
    return verifyHmacSha256Signature(payload, signature, secret);
  }
}
