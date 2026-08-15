import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Features from "@/components/features/Features";
import HowItWorks from "@/components/ai-workflow/HowItWorks";
import RevenueRescue from "@/components/revenue-rescue/RevenueRescue";
import Benefits from "@/components/benefits/Benefits";
import CTA from "@/components/cta/CTA";
import Footer from "@/components/footer/Footer";
import { AuthProvider } from "@/components/auth/AuthProvider";

export default function Home() {
  return (
    <AuthProvider>
      <main className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
        <Navbar />
        <Hero />
        <Features />
        <HowItWorks />
        <RevenueRescue />
        <Benefits />
        <CTA />
        <Footer />
      </main>
    </AuthProvider>
  );
}
