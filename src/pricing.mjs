export function quote(rules, nights) {
  const discountPercent = rules.loyaltyDiscountPercent ?? 0
  const nightlyRate = rules.baseRateCents - Math.round((rules.baseRateCents * discountPercent) / 100)
  const nightlyTax = Math.round((nightlyRate * rules.taxPercent) / 100)
  return (nightlyRate + nightlyTax) * nights
}
