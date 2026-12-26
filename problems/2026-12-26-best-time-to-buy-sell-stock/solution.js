/**
 * @param {number[]} prices
 * @returns {number}
 */
export function maxProfit(prices) {
  let min = prices[0];
  let best = 0;
  for (const p of prices) {
    if (p < min) min = p;
    else best = Math.max(best, p - min);
  }
  return best;
}
