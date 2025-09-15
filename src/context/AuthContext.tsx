// src/context/AuthContext.tsx
'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, LoginCredentials, RegisterCredentials } from '@/lib/types';
import { useRouter } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => boolean;
  register: (credentials: RegisterCredentials) => boolean;
  logout: () => void;
  castVote: () => void;
  addVotes: (amount: number) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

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

  const login = (credentials: LoginCredentials): boolean => {
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = storedUsers.find(
      (u: User) => u.email === credentials.email && u.password === credentials.password
    );

    if (foundUser) {
      updateUserInStorage(foundUser);
      return true;
    }
    return false;
  };

  const register = (credentials: RegisterCredentials): boolean => {
    let storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = storedUsers.find((u: User) => u.email === credentials.email);

    if (existingUser) {
      return false; // User already exists
    }

    const newUser: User = {
      email: credentials.email,
      password: credentials.password,
      role: credentials.role,
    };
    
    if (credentials.role === 'participant') {
      newUser.votes = 5; // Free votes for participants
    }

    if (credentials.role === 'contestant') {
      // In a real app, this might be handled server-side after payment
      // For now, just register them
    }

    storedUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(storedUsers));
    updateUserInStorage(newUser);
    return true;
  }

  const logout = () => {
    updateUserInStorage(null);
    router.push('/');
  };

  const castVote = () => {
    setUser(currentUser => {
        if (currentUser && currentUser.role === 'participant' && (currentUser.votes ?? 0) > 0) {
            const updatedUser = { ...currentUser, votes: currentUser.votes! - 1 };
            updateUserInStorage(updatedUser);
            // Also update the master list of users
            let storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
            storedUsers = storedUsers.map((u: User) => u.email === updatedUser.email ? updatedUser : u);
            localStorage.setItem('users', JSON.stringify(storedUsers));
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
            // Also update the master list of users
            let storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
            storedUsers = storedUsers.map((u: User) => u.email === updatedUser.email ? updatedUser : u);
            localStorage.setItem('users', JSON.stringify(storedUsers));
            return updatedUser;
        }
        return currentUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, castVote, addVotes }}>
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
