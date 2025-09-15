import Link from 'next/link';
import { Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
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
          <Button asChild variant="ghost">
            <Link href="/contestant">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Sign Up</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
