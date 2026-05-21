import { createHmac, timingSafeEqual } from "node:crypto";

export function createHmacSha256Signature(
  payload: string | Buffer,
  secret: string,
): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

export function verifyHmacSha256Signature(
  payload: string | Buffer,
  signature: string,
  secret: string,
): boolean {
  const expectedSignature = createHmacSha256Signature(payload, secret);
  const normalizedSignature = normalizeSignature(signature);

  if (normalizedSignature.length !== expectedSignature.length) {
    return false;
  }

  return timingSafeEqual(
    Buffer.from(expectedSignature, "utf8"),
    Buffer.from(normalizedSignature, "utf8"),
  );
}

function normalizeSignature(signature: string): string {
  return signature
    .trim()
    .replace(/^sha256=/i, "")
    .toLowerCase();
}
