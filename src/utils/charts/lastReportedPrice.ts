import type { Trade } from '@/types';

type ReportedTrade = Pick<Trade, 'pair' | 'is_open' | 'current_rate'>;

export function lastReportedPrice(trades: ReportedTrade[], pair: string) {
  return trades.find(
    ({ pair: tradePair, is_open, current_rate }) =>
      tradePair === pair &&
      is_open &&
      typeof current_rate === 'number' &&
      Number.isFinite(current_rate) &&
      current_rate > 0,
  )?.current_rate;
}
