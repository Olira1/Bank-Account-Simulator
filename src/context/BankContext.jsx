import { createContext, useCallback, useContext, useRef } from 'react';
import { deposit, withdraw, transfer } from '../services/transactionService';
import { getFreshCustomer } from '../services/accountService';
import { AuthContext } from './AuthContext';

export const BankContext = createContext(null);

export function BankProvider({ children }) {
  const { currentUser, refreshCurrentUser } = useContext(AuthContext);

  // Ref so callbacks always have the latest currentUser.id without stale closure
  const currentUserRef = useRef(currentUser);
  currentUserRef.current = currentUser;

  /**
   * Always fetch the freshest copy of the customer from localStorage
   * right before performing an operation. This prevents stale-balance bugs
   * when multiple operations happen in the same session.
   */
  function getFresh() {
    const u = currentUserRef.current;
    if (!u) return null;
    return getFreshCustomer(u.id) || u;
  }

  const handleDeposit = useCallback(
    (amount) => {
      const fresh = getFresh();
      if (!fresh) return { success: false, error: 'Not logged in.' };
      const result = deposit(fresh, amount);
      if (result.success) refreshCurrentUser();
      return result;
    },
    [refreshCurrentUser]
  );

  const handleWithdraw = useCallback(
    (amount) => {
      const fresh = getFresh();
      if (!fresh) return { success: false, error: 'Not logged in.' };
      const result = withdraw(fresh, amount);
      if (result.success) refreshCurrentUser();
      return result;
    },
    [refreshCurrentUser]
  );

  const handleTransfer = useCallback(
    (recipientAccountNumber, amount, description) => {
      const fresh = getFresh();
      if (!fresh) return { success: false, error: 'Not logged in.' };
      const result = transfer(fresh, recipientAccountNumber, amount, description);
      if (result.success) refreshCurrentUser();
      return result;
    },
    [refreshCurrentUser]
  );

  return (
    <BankContext.Provider value={{ handleDeposit, handleWithdraw, handleTransfer }}>
      {children}
    </BankContext.Provider>
  );
}
