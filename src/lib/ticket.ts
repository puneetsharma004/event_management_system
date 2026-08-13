import { createHmac, timingSafeEqual } from "node:crypto";

const secret = () => process.env.TICKET_HMAC_SECRET || "development-only-change-me";
export function signTicket(ticketId: string) { const signature = createHmac("sha256", secret()).update(ticketId).digest("base64url"); return `v1.${ticketId}.${signature}`; }
export function verifyTicket(token: string) {
  const [version, ticketId, signature] = token.split(".");
  if (version !== "v1" || !ticketId || !signature) return null;
  const expected = createHmac("sha256", secret()).update(ticketId).digest("base64url");
  if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  return ticketId;
}
