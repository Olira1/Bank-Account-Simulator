import { createContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  getAdmin,
  getCurrentUser,
  saveCurrentUser,
  clearCurrentUser,
} from '../services/storageService';
import { loginCustomer, getFreshCustomer } from '../services/accountService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  // Keep a ref so refreshCurrentUser always has the latest id without stale closure
  const currentUserRef = useRef(null);
  const isAdminRef = useRef(false);

  function _setUser(user) {
    currentUserRef.current = user;
    setCurrentUser(user);
  }
  function _setAdmin(val) {
    isAdminRef.current = val;
    setIsAdmin(val);
  }

  // Restore session on mount
  useEffect(() => {
    const stored = getCurrentUser();
    if (stored) {
      if (stored.role === 'admin') {
        _setAdmin(true);
        _setUser(stored);
      } else {
        const fresh = getFreshCustomer(stored.id);
        if (fresh) {
          _setUser(fresh);
          saveCurrentUser(fresh);
        }
      }
    }
    setLoading(false);
  }, []);

  /**
   * Login — works for admin and customers.
   * Returns { success, role, error }
   */
  const login = useCallback(({ identifier, password }) => {
    // Admin check
    const admin = getAdmin();
    if (
      admin &&
      identifier.toLowerCase() === admin.email.toLowerCase() &&
      password === admin.password
    ) {
      const adminUser = { ...admin, role: 'admin' };
      saveCurrentUser(adminUser);
      _setUser(adminUser);
      _setAdmin(true);
      return { success: true, role: 'admin' };
    }

    // Customer login
    const result = loginCustomer({ identifier, password });
    if (!result.success) return result;

    saveCurrentUser(result.customer);
    _setUser(result.customer);
    _setAdmin(false);
    return { success: true, role: 'customer' };
  }, []);

  const logout = useCallback(() => {
    clearCurrentUser();
    _setUser(null);
    _setAdmin(false);
  }, []);

  /**
   * Re-reads the current customer from localStorage and updates React state.
   * Uses ref to avoid stale closure — always has the latest id.
   */
  const refreshCurrentUser = useCallback(() => {
    if (!currentUserRef.current || isAdminRef.current) return;
    const fresh = getFreshCustomer(currentUserRef.current.id);
    if (fresh) {
      _setUser(fresh);
      saveCurrentUser(fresh);
    }
  }, []); // no deps needed — uses refs

  return (
    <AuthContext.Provider
      value={{ currentUser, isAdmin, loading, login, logout, refreshCurrentUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
