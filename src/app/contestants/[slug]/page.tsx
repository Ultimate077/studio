import { contestants } from "@/lib/data";
import type { Contestant } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { ArrowLeft, Sparkles, Heart, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type ContestantPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return contestants.map((contestant) => ({
    slug: contestant.slug,
  }));
}

const getContestant = (slug: string): Contestant | undefined => {
  return contestants.find((c) => c.slug === slug);
};

export default function ContestantPage({ params }: ContestantPageProps) {
  const contestant = getContestant(params.slug);

  if (!contestant) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto py-12 px-4 md:px-6">
        <Button asChild variant="ghost" className="mb-8">
            <Link href="/#contestants" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Contestants
            </Link>
        </Button>
        <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
          <div className="md:col-span-2">
            <div className="sticky top-24">
                <Image
                    src={contestant.profileImage.src}
                    alt={`Profile image of ${contestant.name}`}
                    width={contestant.profileImage.width}
                    height={contestant.profileImage.height}
                    className="rounded-lg shadow-lg object-cover w-full aspect-[3/4]"
                    data-ai-hint={contestant.profileImage.hint}
                />
            </div>
          </div>
          <div className="md:col-span-3">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter">
              {contestant.name}
            </h1>
            
            <div className="mt-8 space-y-8">
                <div>
                    <h2 className="font-headline text-2xl font-bold tracking-tight flex items-center gap-3 mb-3">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Introduction
                    </h2>
                    <p className="text-base md:text-lg leading-relaxed">{contestant.profile.introduction}</p>
                </div>
                <div>
                    <h2 className="font-headline text-2xl font-bold tracking-tight flex items-center gap-3 mb-3">
                        <Trophy className="h-6 w-6 text-primary" />
                        Ambitions
                    </h2>
                    <p className="text-base md:text-lg leading-relaxed">{contestant.profile.ambitions}</p>
                </div>
                <div>
                    <h2 className="font-headline text-2xl font-bold tracking-tight flex items-center gap-3 mb-3">
                        <Heart className="h-6 w-6 text-primary" />
                        Community Involvement
                    </h2>
                    <p className="text-base md:text-lg leading-relaxed">{contestant.profile.communityInvolvement}</p>
                </div>
            </div>

            <h2 className="font-headline text-3xl font-bold tracking-tighter mt-12 mb-6">
              Gallery
            </h2>
            <Carousel className="w-full" opts={{ loop: true }}>
              <CarouselContent>
                {contestant.galleryImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-video relative rounded-lg overflow-hidden shadow-md">
                        <Image
                            src={image.src}
                            alt={`${contestant.name} gallery image ${index + 1}`}
                            width={image.width}
                            height={image.height}
                            className="object-cover w-full h-full"
                            data-ai-hint={image.hint}
                        />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="ml-14" />
              <CarouselNext className="mr-14" />
            </Carousel>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
