import { CURRENCIES } from '@/config/store';
import { CurrencyCode, RegionCode } from '@/lib/types';

export function formatPrice(amountInr: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency] || CURRENCIES.INR;
  const converted = amountInr * cfg.rateFromInr;

  if (currency === 'INR') {
    return `₹${Math.round(converted).toLocaleString('en-IN')}`;
  }
  return `${cfg.symbol}${converted.toFixed(2)}`;
}

export function getDefaultCurrencyForRegion(region: RegionCode): CurrencyCode {
  return region === 'IN' ? 'INR' : 'USD';
}
