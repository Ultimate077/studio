// src/context/AuthContext.tsx
'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type User = {
  email: string;
  role: 'contestant' | 'participant' | 'admin';
  votes?: number;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (user: User) => void;
  logout: () => void;
  castVote: () => void;
  addVotes: (amount: number) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem('user');
    }
    setLoading(false);
  }, []);

  const updateUserInStorage = (updatedUser: User | null) => {
    if (updatedUser) {
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } else {
      localStorage.removeItem('user');
    }
    setUser(updatedUser);
  };

  const login = (userData: User) => {
    updateUserInStorage(userData);
  };

  const logout = () => {
    updateUserInStorage(null);
  };

  const castVote = () => {
    setUser(currentUser => {
        if (currentUser && currentUser.role === 'participant' && (currentUser.votes ?? 0) > 0) {
            const updatedUser = { ...currentUser, votes: currentUser.votes! - 1 };
            updateUserInStorage(updatedUser);
            return updatedUser;
        }
        return currentUser;
    });
  };

  const addVotes = (amount: number) => {
    setUser(currentUser => {
        if (currentUser && currentUser.role === 'participant') {
            const updatedUser = { ...currentUser, votes: (currentUser.votes ?? 0) + amount };
            updateUserInStorage(updatedUser);
            return updatedUser;
        }
        return currentUser;
    });
  };


  return (
    <AuthContext.Provider value={{ user, loading, login, logout, castVote, addVotes }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
