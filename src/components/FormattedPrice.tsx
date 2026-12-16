'use client';

import { useStore } from '@/context/StoreContext';

export function FormattedPrice({ amountInr }: { amountInr: number }) {
  const { format } = useStore();
  return <>{format(amountInr)}</>;
}
