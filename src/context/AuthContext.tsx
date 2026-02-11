import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { Role } from '../types';

interface AuthUser {
  id: string;
  name: string;
  role: Role;
}

interface AuthContextType {
  user: AuthUser | null;
  loginAs: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const defaultUsers: Record<Role, AuthUser> = {
  landlord: { id: 'landlord-1', name: 'Ama Asante', role: 'landlord' },
  tenant: { id: 'tenant-1', name: 'Tenant Demo', role: 'tenant' }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = localStorage.getItem('benjis-user');
    return stored ? (JSON.parse(stored) as AuthUser) : null;
  });

  const loginAs = (role: Role) => {
    const selected = defaultUsers[role];
    setUser(selected);
    localStorage.setItem('benjis-user', JSON.stringify(selected));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('benjis-user');
  };

  const value = useMemo(() => ({ user, loginAs, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used in AuthProvider');
  return context;
};
