import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_USERS } from '../data/initialDatabase';

const AuthContext = createContext(null);

const STORAGE_KEY = 'offertrust_auth_user';

export const ADMIN_CREDENTIALS = {
  userId: 'admin@verifyhire.org',
  legacyUserId: 'admin@offertrust.org',
  username: 'admin',
  password: 'Admin@VerifyHire2026!',
  allowedPasswords: ['Admin@VerifyHire2026!', 'Admin@OfferTrust2026!', 'admin123', 'admin']
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to load user from localStorage:', e);
    }
    // Default logged in as demo Candidate for seamless immediate exploration
    return INITIAL_USERS[0];
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [currentUser]);

  const login = async (identifier, password, requestedRole) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 350));
    const cleanId = (identifier || '').trim().toLowerCase();

    // 1. Specific Admin Credentials Check
    if (cleanId === 'admin@verifyhire.org' || cleanId === 'admin@offertrust.org' || cleanId === 'admin' || requestedRole === 'admin') {
      const isAuthorized = ADMIN_CREDENTIALS.allowedPasswords.includes(password);
      if (!isAuthorized) {
        setLoading(false);
        return {
          success: false,
          error: 'Access Denied: Invalid Admin password. Authorized Admin Master Key required: Admin@VerifyHire2026!'
        };
      }
      const adminUser = INITIAL_USERS.find(u => u.role === 'admin') || INITIAL_USERS[3];
      setCurrentUser(adminUser);
      setLoading(false);
      return { success: true, user: adminUser };
    }

    // 2. Candidate and HR / Company Users Check
    const registered = JSON.parse(localStorage.getItem('offertrust_registered_users') || '[]');
    const allUsers = [...INITIAL_USERS, ...registered];

    const found = allUsers.find(u => u.email.toLowerCase() === cleanId);

    if (found) {
      if (found.role === 'admin') {
        const isAuthorized = ADMIN_CREDENTIALS.allowedPasswords.includes(password);
        if (!isAuthorized) {
          setLoading(false);
          return {
            success: false,
            error: 'Invalid Admin Password! Please enter the authorized master password: Admin@OfferTrust2026!'
          };
        }
      }
      setCurrentUser(found);
      setLoading(false);
      return { success: true, user: found };
    }

    // 3. Graceful provisioning for new demo accounts (candidate / hr only)
    let inferredRole = requestedRole || 'candidate';
    if (inferredRole === 'admin') {
      setLoading(false);
      return { success: false, error: 'Unauthorized Admin ID. Please use specific admin ID: admin@offertrust.org' };
    }
    if (cleanId.includes('hr') || cleanId.includes('recruiter') || cleanId.includes('company')) {
      inferredRole = 'hr';
    }

    const newUser = {
      id: 'user-' + Date.now(),
      name: cleanId.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email: cleanId.includes('@') ? cleanId : `${cleanId}@demo.com`,
      role: inferredRole,
      title: inferredRole === 'hr' ? 'Talent Partner' : 'Professional Candidate',
      companyName: inferredRole === 'hr' ? 'Registered Enterprise' : undefined,
      phone: '+91 98765 00000',
      location: 'India',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`,
      consentSettings: {
        shareSalaryWithAuthorizedHR: true,
        shareSalaryWithVerifiedCompaniesOnly: true,
        anonymizeProfileInPublicSearches: true,
        allowAuditLogging: true
      },
      createdAt: new Date().toISOString()
    };

    const updatedRegistered = [...registered, newUser];
    localStorage.setItem('offertrust_registered_users', JSON.stringify(updatedRegistered));
    setCurrentUser(newUser);
    setLoading(false);
    return { success: true, user: newUser };
  };

  const register = async ({ name, email, password: _password, role = 'candidate', companyName = '', title = '', cin = '' }) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));

    if (role === 'admin') {
      setLoading(false);
      return {
        success: false,
        error: 'Registration of Admin accounts is prohibited. Admin accounts are provisioned via system security governance only.'
      };
    }

    const registered = JSON.parse(localStorage.getItem('offertrust_registered_users') || '[]');
    const allUsers = [...INITIAL_USERS, ...registered];

    const exists = allUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      setLoading(false);
      return { success: false, error: 'An account with this email address already exists. Please sign in.' };
    }

    const newUser = {
      id: 'user-' + Date.now(),
      name,
      email,
      role, // 'candidate' or 'hr'
      title: title || (role === 'hr' ? 'HR Recruiter' : 'Candidate'),
      companyName: role === 'hr' ? companyName : undefined,
      cin: role === 'hr' ? cin : undefined,
      companyId: role === 'hr' ? `comp-${Date.now()}` : undefined,
      phone: '+91 90000 12345',
      location: 'India',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      consentSettings: {
        shareSalaryWithAuthorizedHR: true,
        shareSalaryWithVerifiedCompaniesOnly: true,
        anonymizeProfileInPublicSearches: true,
        allowAuditLogging: true
      },
      createdAt: new Date().toISOString()
    };

    localStorage.setItem('offertrust_registered_users', JSON.stringify([...registered, newUser]));
    setCurrentUser(newUser);
    setLoading(false);
    return { success: true, user: newUser };
  };

  const loginAs = (role) => {
    if (role === 'candidate') {
      setCurrentUser(INITIAL_USERS[0]); // Alex Morgan
    } else if (role === 'hr') {
      setCurrentUser(INITIAL_USERS[1]); // Sarah Jenkins (TCS VP Talent)
    } else if (role === 'admin') {
      setCurrentUser(INITIAL_USERS[3]); // Evelyn Reed (Chief Trust Officer)
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updates) => {
    setCurrentUser(prev => {
      const updated = { ...prev, ...updates };
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      loading,
      login,
      register,
      loginAs,
      logout,
      updateProfile,
      ADMIN_CREDENTIALS
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
