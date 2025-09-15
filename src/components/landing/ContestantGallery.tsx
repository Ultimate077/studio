import { contestants } from "@/lib/data";
import ContestantCard from "../common/ContestantCard";

const ContestantGallery = () => {
  return (
    <section id="contestants" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-headline text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">
          Meet the Contestants
        </h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-center mt-4">
          Discover the talented and inspiring individuals competing for the crown.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {contestants.map((contestant) => (
            <ContestantCard key={contestant.id} contestant={contestant} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContestantGallery;
