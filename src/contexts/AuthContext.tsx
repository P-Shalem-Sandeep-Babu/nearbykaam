import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'seeker' | 'employer';

export interface User {
  id: string;
  phone: string;
  role: UserRole;
  name: string;
  isVerified?: boolean;
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  // Seeker specific
  skills?: string[];
  availability?: string;
  rating?: number;
  jobsCompleted?: number;
  // Employer specific
  businessName?: string;
  businessType?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (phone: string) => void;
  setRole: (role: UserRole) => void;
  updateProfile: (data: Partial<User>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (phone: string) => {
    setUser({
      id: `user_${Date.now()}`,
      phone,
      role: 'seeker',
      name: '',
    });
  };

  const setRole = (role: UserRole) => {
    if (user) {
      setUser({ ...user, role });
    }
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        setRole,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
