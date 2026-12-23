import { createContext, useState, useEffect, useCallback } from 'react';
import { getAdmin, getCurrentUser, saveCurrentUser, clearCurrentUser } from '../services/storageService';
import { loginCustomer } from '../services/accountService';
import { getFreshCustomer } from '../services/accountService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const stored = getCurrentUser();
    if (stored) {
      if (stored.role === 'admin') {
        setIsAdmin(true);
        setCurrentUser(stored);
      } else {
        // Refresh customer data from storage in case it changed
        const fresh = getFreshCustomer(stored.id);
        if (fresh) {
          setCurrentUser(fresh);
          saveCurrentUser(fresh);
        }
      }
    }
    setLoading(false);
  }, []);

  /**
   * Login handler — works for both admin and customers.
   * Returns { success, error }
   */
  const login = useCallback(({ identifier, password }) => {
    // Check admin first
    const admin = getAdmin();
    if (
      admin &&
      (identifier.toLowerCase() === admin.email.toLowerCase()) &&
      password === admin.password
    ) {
      const adminUser = { ...admin, role: 'admin' };
      saveCurrentUser(adminUser);
      setCurrentUser(adminUser);
      setIsAdmin(true);
      return { success: true, role: 'admin' };
    }

    // Customer login
    const result = loginCustomer({ identifier, password });
    if (!result.success) return result;

    saveCurrentUser(result.customer);
    setCurrentUser(result.customer);
    setIsAdmin(false);
    return { success: true, role: 'customer' };
  }, []);

  const logout = useCallback(() => {
    clearCurrentUser();
    setCurrentUser(null);
    setIsAdmin(false);
  }, []);

  /**
   * Refresh current user from storage (call after balance updates).
   */
  const refreshCurrentUser = useCallback(() => {
    if (!currentUser || isAdmin) return;
    const fresh = getFreshCustomer(currentUser.id);
    if (fresh) {
      setCurrentUser(fresh);
      saveCurrentUser(fresh);
    }
  }, [currentUser, isAdmin]);

  return (
    <AuthContext.Provider
      value={{ currentUser, isAdmin, loading, login, logout, refreshCurrentUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
