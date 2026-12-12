import { describe, expect, it } from 'vitest';
import { lastReportedPrice } from '@/utils/charts/lastReportedPrice';

const pair = 'BTC/USDT';
const openTrade = { pair, is_open: true, current_rate: 101.25 };

describe('lastReportedPrice', () => {
  it('uses the reported rate from an open trade for the chart pair', () => {
    expect(
      lastReportedPrice(
        [
          { ...openTrade, pair: 'ETH/USDT', current_rate: 25 },
          { ...openTrade, is_open: false, current_rate: 110 },
          openTrade,
        ],
        pair,
      ),
    ).toBe(101.25);
  });

  it('does not substitute another pair or an already closed trade', () => {
    expect(
      lastReportedPrice(
        [
          { ...openTrade, pair: 'ETH/USDT' },
          { ...openTrade, is_open: false },
        ],
        pair,
      ),
    ).toBeUndefined();
  });

  it.each([undefined, 0, -1, NaN, Infinity])('ignores unavailable rates (%s)', (rate) => {
    expect(lastReportedPrice([{ ...openTrade, current_rate: rate }], pair)).toBeUndefined();
  });
});
