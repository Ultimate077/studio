import type { Contestant } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

type ContestantCardProps = {
  contestant: Contestant;
};

const ContestantCard = ({ contestant }: ContestantCardProps) => {
  return (
    <Link href={`/contestants/${contestant.slug}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative overflow-hidden">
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
        </CardContent>
      </Card>
    </Link>
  );
};

export default ContestantCard;
