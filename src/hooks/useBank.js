import { useContext } from 'react';
import { BankContext } from '../context/BankContext';

export function useBank() {
  const ctx = useContext(BankContext);
  if (!ctx) throw new Error('useBank must be used within a BankProvider');
  return ctx;
}
