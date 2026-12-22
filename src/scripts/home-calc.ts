// Pure formulas behind every calculator on the new-site preview. No DOM here, so they can be tested on their own
// (see scripts/lab-calc.test.mjs). All results are illustrative estimates, never quotations or advice.

/** Reducing-balance loan: equal monthly repayments. annualPct is the yearly rate in per cent. */
export function loan(amount: number, annualPct: number, months: number) {
  const n = Math.max(0, Math.floor(months)), r = annualPct / 100 / 12;
  const monthly = n === 0 ? 0 : r === 0 ? amount / n : (amount * r) / (1 - Math.pow(1 + r, -n));
  const total = monthly * n;
  return { monthly, interest: total - amount, total };
}

/** Study budget: yearly tuition and accommodation plus monthly living costs, over a number of years. */
export function education(tuition: number, accommodation: number, livingMonthly: number, years: number) {
  const annual = tuition + accommodation + livingMonthly * 12;
  return { annual, programme: annual * years };
}

/** Safari estimate: each guest pays the lodge rate plus the destination's daily fee, for every night. */
export function safari(guests: number, nights: number, lodgePerNight: number, feePerNight: number) {
  const perPerson = nights * (lodgePerNight + feePerNight);
  return { perPerson, trip: perPerson * guests };
}

/** Rental yield: gross = yearly rent / price; net takes yearly operating expenses off first. Yields in per cent. */
export function rentalYield(price: number, monthlyRent: number, annualExpenses: number) {
  const annual = monthlyRent * 12;
  return { annual, gross: price > 0 ? (annual / price) * 100 : 0, net: price > 0 ? ((annual - annualExpenses) / price) * 100 : 0 };
}

/** Golive's own calculator: what a higher enquiry-to-customer rate would add. Rates in per cent. */
export function missed(enquiries: number, currentPct: number, targetPct: number, contribution: number) {
  const current = (enquiries * currentPct) / 100, potential = (enquiries * targetPct) / 100, extra = potential - current;
  return { current, potential, extra, monthly: extra * contribution, annual: extra * contribution * 12 };
}

/** Share of one stage that reaches the next, in per cent (0 when there is nothing to divide by). */
export const rate = (part: number, whole: number) => (whole > 0 ? (part / whole) * 100 : 0);
