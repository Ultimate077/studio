import ContestantGallery from "@/components/landing/ContestantGallery";
import EventSchedule from "@/components/landing/EventSchedule";
import Hero from "@/components/landing/Hero";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import RegistrationForm from "@/components/landing/RegistrationForm";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <EventSchedule />
        <ContestantGallery />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}
