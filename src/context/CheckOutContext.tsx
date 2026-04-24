import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { CheckoutState } from '../types/types';

interface CheckoutContextValue extends CheckoutState {
  setSelectedAddressId: (id: string) => void;
  setSelectedShippingId: (id: string) => void;
  setSelectedPaymentMethod: (m: CheckoutState['selectedPaymentMethod']) => void;
  setSavedCardId: (id: string | null) => void;
}

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export const CheckoutProvider = ({ children }: { children: ReactNode }) => {
  const [selectedAddressId, setSelectedAddressId] = useState('home');
  const [selectedShippingId, setSelectedShippingId] = useState('economy');
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<CheckoutState['selectedPaymentMethod']>('card');
  const [savedCardId, setSavedCardId] = useState<string | null>('card-demo');

  return (
    <CheckoutContext.Provider
      value={{
        selectedAddressId,
        selectedShippingId,
        selectedPaymentMethod,
        savedCardId,
        setSelectedAddressId,
        setSelectedShippingId,
        setSelectedPaymentMethod,
        setSavedCardId,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckout = () => {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error('useCheckout must be used within CheckoutProvider');
  return ctx;
};
