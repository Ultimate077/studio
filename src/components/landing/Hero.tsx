import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] text-primary-foreground overflow-hidden">
      <Image
        src="https://picsum.photos/seed/hero/1800/1200"
        alt="Pageant stage background"
        fill
        className="object-cover"
        data-ai-hint="pageant stage"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/20 to-transparent" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
        <div className="bg-black/30 backdrop-blur-sm p-8 rounded-lg">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter drop-shadow-lg">
            Raffia City Pageant Showcase
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow">
            Celebrating Beauty, Talent, and Grace
          </p>
          <Button asChild size="lg" className="mt-8 transition-transform hover:scale-105">
            <Link href="/#contestants">Meet the Contestants</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
