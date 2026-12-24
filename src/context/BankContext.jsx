import { createContext, useCallback, useContext, useRef } from 'react';
import { deposit, withdraw, transfer } from '../services/transactionService';
import { getFreshCustomer } from '../services/accountService';
import { AuthContext } from './AuthContext';

export const BankContext = createContext(null);

export function BankProvider({ children }) {
  const { currentUser, refreshCurrentUser } = useContext(AuthContext);

  // Ref so callbacks always access the latest currentUser.id without stale closure
  const currentUserRef = useRef(currentUser);
  currentUserRef.current = currentUser;

  /**
   * Re-reads the customer from localStorage before every operation.
   * This ensures we always use the latest balance and status,
   * even if the admin deactivated the account mid-session.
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
      if (fresh.status === 'inactive') {
        return { success: false, error: 'Your account has been deactivated. Please contact support.' };
      }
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
      if (fresh.status === 'inactive') {
        return { success: false, error: 'Your account has been deactivated. Please contact support.' };
      }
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
      if (fresh.status === 'inactive') {
        return { success: false, error: 'Your account has been deactivated. Please contact support.' };
      }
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
