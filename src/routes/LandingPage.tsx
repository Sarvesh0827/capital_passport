import { Header } from "../components/layout/Header";
import { FeatureCards } from "../components/landing/FeatureCards";
import { Hero } from "../components/landing/Hero";
import { HowItWorks } from "../components/landing/HowItWorks";
import { PrivacyArchitectureCard } from "../components/landing/PrivacyArchitectureCard";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <FeatureCards />
      <PrivacyArchitectureCard />
      <HowItWorks />

      {/* Bottom CTA */}
      <section className="py-16 px-4 sm:px-6 bg-white text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-3">
          Ready to see it in action?
        </h2>
        <p className="text-slate-500 text-sm mb-6 max-w-md mx-auto">
          Load the Amani Cold Chain demo and walk through the full flow — from financial data
          to lender memo — in under 3 minutes.
        </p>
        <button
          onClick={() => navigate("/app?demo=true")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-900 text-white font-bold text-sm hover:bg-navy-800 transition-colors"
        >
          Try Demo Business — Amani Cold Chain
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      <footer className="bg-navy-950 border-t border-navy-800 py-8 px-4 text-center">
        <p className="text-navy-400 text-xs">
          Capital Passport — Capital without surveillance. Powered by Krava privacy infrastructure.
        </p>
        <p className="text-navy-600 text-xs mt-1">
          Does not approve loans, generate credit scores, or guarantee funding.
        </p>
      </footer>
    </div>
  );
}
