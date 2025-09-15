import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import RegistrationForm from "@/components/landing/RegistrationForm";

export default function RegisterPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}
