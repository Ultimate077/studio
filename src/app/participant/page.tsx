// src/app/participant/page.tsx
'use client';

import { contestants } from '@/lib/data';
import VotingContestantCard from '@/components/participant/VotingContestantCard';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import BuyVotesDialog from '@/components/participant/BuyVotesDialog';

export default function ParticipantDashboard() {
  const { user, castVote } = useAuth();
  const { toast } = useToast();

  const handleVote = (contestantId: number) => {
    if (user && user.votes > 0) {
      castVote();
      const contestant = contestants.find(c => c.id === contestantId);
      toast({
        title: 'Vote Cast!',
        description: `You have successfully voted for ${contestant?.name}. You have ${user.votes - 1} votes left.`,
      });
    } else {
      toast({
        title: 'No votes left!',
        description: 'Please buy more votes to continue.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="font-headline text-3xl font-bold">Vote for your Favorite Contestant</h1>
            <p className="text-muted-foreground">You have {user?.votes ?? 0} votes remaining.</p>
        </div>
        <BuyVotesDialog />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {contestants.map((contestant) => (
          <VotingContestantCard
            key={contestant.id}
            contestant={contestant}
            onVote={handleVote}
            canVote={(user?.votes ?? 0) > 0}
          />
        ))}
      </div>
    </div>
  );
}
