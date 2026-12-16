import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";

const voucher = z.object({
  id: z.string().regex(/^[0-9A-F]{12}$/),
  gift: z.string().trim().min(3).max(75),
  branch: z.string().trim().min(2).max(32),
  exp: z.number().int(),
});

function hash(value: string) {
  return createHash("sha256").update(value).digest();
}

export function staffCanIssue(authorization: string | null, password: string) {
  if (!authorization?.startsWith("Basic ")) return false;
  const credentials = Buffer.from(authorization.slice(6), "base64").toString();
  return timingSafeEqual(hash(credentials), hash(`luvania:${password}`));
}

function signature(encoded: string, secret: string) {
  return createHmac("sha256", secret).update("voucher:" + encoded).digest("base64url");
}

export function issueVoucher(reference: string, gift: string, branch: string, secret: string) {
  const id = createHmac("sha256", secret).update(`reference:${branch}:${reference.trim().toUpperCase()}`)
    .digest("hex").slice(0, 12).toUpperCase();
  const exp = Math.floor(Date.now() / 1000) + 180 * 86_400;
  const encoded = Buffer.from(JSON.stringify(voucher.parse({ id, gift, branch, exp }))).toString("base64url");
  return `${encoded}.${signature(encoded, secret)}`;
}

export function verifyVoucher(token: string, secret: string) {
  if (token.length > 650 || !/^[\w-]+\.[\w-]{43}$/.test(token)) return null;
  const [encoded, supplied] = token.split(".");
  if (!timingSafeEqual(Buffer.from(supplied), Buffer.from(signature(encoded, secret)))) return null;
  try {
    const value = voucher.parse(JSON.parse(Buffer.from(encoded, "base64url").toString()));
    return value.exp >= Math.floor(Date.now() / 1000) ? value : null;
  } catch {
    return null;
  }
}
