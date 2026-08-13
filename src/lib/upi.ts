export function buildUpiUri({ vpa, payeeName, amountInRupees, referenceCode }: { vpa: string; payeeName: string; amountInRupees: number; referenceCode: string }) {
  const params = new URLSearchParams({ pa: vpa, pn: payeeName, am: amountInRupees.toFixed(2), tn: referenceCode, cu: "INR" });
  return `upi://pay?${params.toString()}`;
}

export function createReferenceCode(eventPrefix: string) {
  const suffix = crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
  return `EVT-${eventPrefix.slice(0, 6).toUpperCase()}-${suffix}`;
}
