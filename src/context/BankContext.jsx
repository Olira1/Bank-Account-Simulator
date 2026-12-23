import { createContext, useCallback, useContext } from 'react';
import { deposit, withdraw, transfer } from '../services/transactionService';
import { AuthContext } from './AuthContext';

export const BankContext = createContext(null);

export function BankProvider({ children }) {
  const { currentUser, refreshCurrentUser } = useContext(AuthContext);

  const handleDeposit = useCallback(
    (amount) => {
      if (!currentUser) return { success: false, error: 'Not logged in.' };
      const result = deposit(currentUser, amount);
      if (result.success) refreshCurrentUser();
      return result;
    },
    [currentUser, refreshCurrentUser]
  );

  const handleWithdraw = useCallback(
    (amount) => {
      if (!currentUser) return { success: false, error: 'Not logged in.' };
      const result = withdraw(currentUser, amount);
      if (result.success) refreshCurrentUser();
      return result;
    },
    [currentUser, refreshCurrentUser]
  );

  const handleTransfer = useCallback(
    (recipientAccountNumber, amount, description) => {
      if (!currentUser) return { success: false, error: 'Not logged in.' };
      const result = transfer(currentUser, recipientAccountNumber, amount, description);
      if (result.success) refreshCurrentUser();
      return result;
    },
    [currentUser, refreshCurrentUser]
  );

  return (
    <BankContext.Provider value={{ handleDeposit, handleWithdraw, handleTransfer }}>
      {children}
    </BankContext.Provider>
  );
}
