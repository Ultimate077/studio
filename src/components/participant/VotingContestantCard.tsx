// src/components/participant/VotingContestantCard.tsx
import type { Contestant } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Vote } from "lucide-react";

type VotingContestantCardProps = {
  contestant: Contestant;
  onVote: (contestantId: number) => void;
  canVote: boolean;
};

const VotingContestantCard = ({ contestant, onVote, canVote }: VotingContestantCardProps) => {
  return (
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 flex flex-col">
        <CardContent className="p-0 flex-grow">
          <Link href={`/contestants/${contestant.slug}`} className="group block">
            <div className="aspect-[3/4] relative overflow-hidden">
                <Image
                src={contestant.profileImage.src}
                alt={`Profile image of ${contestant.name}`}
                width={contestant.profileImage.width}
                height={contestant.profileImage.height}
                className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-105"
                data-ai-hint={contestant.profileImage.hint}
                />
            </div>
            <div className="p-4 bg-background">
                <h3 className="font-headline text-xl font-semibold text-center">
                {contestant.name}
                </h3>
            </div>
          </Link>
        </CardContent>
        <CardFooter className="p-4">
            <Button 
                className="w-full" 
                onClick={() => onVote(contestant.id)}
                disabled={!canVote}
            >
                <Vote className="mr-2 h-4 w-4" />
                {canVote ? "Cast Vote" : "No Votes Left"}
            </Button>
        </CardFooter>
      </Card>
  );
};

export default VotingContestantCard;
