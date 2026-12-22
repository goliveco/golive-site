// Checks for the calculator formulas in src/scripts/lab-calc.ts. Run: node --experimental-strip-types scripts/lab-calc.test.mjs
import assert from 'node:assert/strict';
import { loan, education, safari, rentalYield, missed, rate } from '../src/scripts/lab-calc.ts';
const near = (a, b, tol = 0.5) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);
let n = 0; const t = (name, fn) => { fn(); n++; console.log('PASS', name); };

t('loan: KSh 1,000,000 at 14% over 24 months', () => { const r = loan(1000000, 14, 24); near(r.monthly, 48012.89, 0.01); near(r.total, 1152309.3, 0.5); near(r.interest, 152309.3, 0.5); });
t('loan: zero interest is the amount split evenly', () => { const r = loan(120000, 0, 12); assert.equal(r.monthly, 10000); assert.equal(r.interest, 0); assert.equal(r.total, 120000); });
t('loan: one month repays the amount plus one month of interest', () => { const r = loan(100000, 12, 1); near(r.monthly, 101000, 0.001); });
t('loan: repayments always add up to the total', () => { for (const [p, a, m] of [[250000, 9.5, 36], [5000000, 13, 120], [80000, 30, 6]]) { const r = loan(p, a, m); near(r.monthly * m, r.total, 1e-6); near(r.total - p, r.interest, 1e-6); assert.ok(r.interest > 0); } });
t('loan: zero months gives zeroes, not a division by zero', () => { const r = loan(100000, 12, 0); assert.equal(r.monthly, 0); assert.ok(Number.isFinite(r.total)); });
t('education: yearly and full-programme budget', () => { const r = education(350000, 180000, 35000, 3); assert.equal(r.annual, 950000); assert.equal(r.programme, 2850000); });
t('safari: per person and whole trip', () => { const r = safari(2, 4, 18000, 12000); assert.equal(r.perPerson, 120000); assert.equal(r.trip, 240000); });
t('safari: one guest pays the per-person cost', () => { const r = safari(1, 3, 65000, 8000); assert.equal(r.trip, r.perPerson); assert.equal(r.trip, 219000); });
t('rental yield: gross and net', () => { const r = rentalYield(12000000, 85000, 150000); assert.equal(r.annual, 1020000); near(r.gross, 8.5, 1e-9); near(r.net, 7.25, 1e-9); });
t('rental yield: no price gives zero, not infinity', () => { const r = rentalYield(0, 85000, 0); assert.equal(r.gross, 0); assert.equal(r.net, 0); });
t('missed enquiries: the example in the brief', () => { const r = missed(100, 12, 17, 50000); near(r.current, 12, 1e-9); near(r.potential, 17, 1e-9); near(r.extra, 5, 1e-9); near(r.monthly, 250000, 1e-6); near(r.annual, 3000000, 1e-6); });
t('missed enquiries: a lower target gives a negative difference, shown as it is', () => { const r = missed(200, 20, 15, 10000); near(r.extra, -10, 1e-9); near(r.monthly, -100000, 1e-6); });
t('rate: share of the previous stage', () => { near(rate(7, 60), 11.6667, 0.001); assert.equal(rate(5, 0), 0); });
console.log(`${n} of ${n} formula checks passed`);
