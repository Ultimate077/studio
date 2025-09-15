// src/components/landing/HomeRegistration.tsx
import Link from "next/link";
import { Button } from "../ui/button";

export default function HomeRegistration() {
    return (
        <section id="register" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Join the Excitement
                </h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
                    Sign up as a participant to vote for your favorite contestant, or register as a contestant to be part of the showcase.
                </p>
                <div className="mx-auto max-w-lg mt-8">
                   <Button asChild size="lg">
                     <Link href="/register">Get Started</Link>
                   </Button>
                </div>
            </div>
        </section>
    );
}
