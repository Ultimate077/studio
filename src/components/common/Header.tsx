import Link from 'next/link';
import { Crown } from 'lucide-react';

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
        <nav>
          <Link href="/#contestants" className="text-sm font-medium transition-colors hover:text-primary">
            Contestants
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
