import React, { createContext, useContext, useState, useCallback } from 'react';
import type { CurrencyCode, CurrencyOption } from '../types/types';

const RATES: Record<CurrencyCode, number> = {
  INR: 83.5,
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  AED: 3.67,
  JPY: 149.5,
};

export const CURRENCIES: CurrencyOption[] = [
  { code: 'INR', symbol: '₹', label: 'Indian Rupee', flag: '🇮🇳' },
  { code: 'USD', symbol: '$', label: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', symbol: '€', label: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', symbol: '£', label: 'British Pound', flag: '🇬🇧' },
  { code: 'AED', symbol: 'د.إ', label: 'UAE Dirham', flag: '🇦🇪' },
  { code: 'JPY', symbol: '¥', label: 'Japanese Yen', flag: '🇯🇵' },
];

interface CurrencyContextValue {
  currency: CurrencyOption;
  setCurrency: (code: CurrencyCode) => void;
  format: (usdPrice: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currency, setCurrencyState] = useState<CurrencyOption>(
    CURRENCIES.find(c => c.code === 'INR')!,
  );

  const setCurrency = useCallback((code: CurrencyCode) => {
    const found = CURRENCIES.find(c => c.code === code);
    if (found) setCurrencyState(found);
  }, []);

  const format = useCallback(
    (usdPrice: number) => {
      const converted = usdPrice * RATES[currency.code];
      const decimals = currency.code === 'JPY' ? 0 : 2;
      return `${currency.symbol}${converted.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}`;
    },
    [currency],
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be inside CurrencyProvider');
  return ctx;
};
