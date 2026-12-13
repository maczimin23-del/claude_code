import { AiAssistant } from "@/components/AiAssistant";
import { BookingWidget } from "@/components/BookingWidget";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustSection } from "@/components/TrustSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <BookingWidget />
        <TrustSection />
        <FaqSection />
      </main>
      <Footer />
      <AiAssistant />
    </>
  );
}
