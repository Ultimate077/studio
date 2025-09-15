// src/components/participant/BuyVotesDialog.tsx
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { DollarSign } from 'lucide-react';

export default function BuyVotesDialog() {
  const [votesToBuy, setVotesToBuy] = useState(10);
  const [isOpen, setIsOpen] = useState(false);
  const { addVotes } = useAuth();
  const { toast } = useToast();

  const handleBuyVotes = () => {
    addVotes(votesToBuy);
    toast({
      title: 'Purchase Successful!',
      description: `You have successfully purchased ${votesToBuy} votes.`,
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
            <DollarSign className="mr-2 h-4 w-4" /> Buy More Votes
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Buy More Votes</DialogTitle>
          <DialogDescription>
            Each vote costs $1. Select how many votes you'd like to purchase.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="votes" className="text-right">
              Votes
            </Label>
            <Input
              id="votes"
              type="number"
              value={votesToBuy}
              onChange={(e) => setVotesToBuy(Number(e.target.value))}
              className="col-span-3"
              min="1"
            />
          </div>
          <div className="text-center font-bold text-lg">
            Total: ${votesToBuy}
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleBuyVotes}>
            Complete Purchase
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
