// src/components/common/Header.tsx
'use client';

import Link from 'next/link';
import { Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { Fragment } from 'react';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-50 w-full border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <Crown className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold tracking-tight">
            Raffia City Pageant
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/#contestants" className="text-sm font-medium transition-colors hover:text-primary">
            Contestants
          </Link>
          <Link href="/#contact" className="text-sm font-medium transition-colors hover:text-primary">
            Contact Us
          </Link>
          {user ? (
            <Fragment>
              {user.role === 'contestant' && (
                <Button asChild variant="ghost">
                  <Link href="/contestant">Dashboard</Link>
                </Button>
              )}
               {user.role === 'participant' && (
                <Button asChild variant="ghost">
                  <Link href="/participant">Dashboard</Link>
                </Button>
              )}
              {user.role === 'admin' && (
                <Button asChild variant="ghost">
                    <Link href="/admin">Dashboard</Link>
                </Button>
              )}
              <Button onClick={logout} variant="outline">Logout</Button>
            </Fragment>
          ) : (
            <Fragment>
              <Button asChild variant="ghost">
                <Link href="/register">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Sign Up</Link>
              </Button>
            </Fragment>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
