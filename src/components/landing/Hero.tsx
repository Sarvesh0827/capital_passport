import { ArrowRight, Play, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { HERO_HEADLINE, HERO_SUBHEAD } from "../../config";

export function Hero() {
  const navigate = useNavigate();

  return (
    <section className="bg-navy-950 text-white py-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-800 border border-navy-700 text-gold-400 text-xs font-medium mb-6">
          <Shield className="w-3.5 h-3.5" />
          Powered by Krava privacy infrastructure
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-5 text-white">
          {HERO_HEADLINE}
        </h1>

        <p className="text-lg text-navy-300 leading-relaxed mb-8 max-w-2xl mx-auto">
          {HERO_SUBHEAD}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {/* Primary CTA — goes straight to analysis with demo data pre-loaded */}
          <button
            onClick={() => navigate("/app?demo=true")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gold-500 text-navy-950 font-bold text-sm hover:bg-gold-400 transition-colors shadow-lg"
          >
            <Play className="w-4 h-4" />
            Try Demo Business
          </button>
          <button
            onClick={() => navigate("/app")}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-navy-600 text-white font-semibold text-sm hover:border-navy-400 hover:bg-navy-900 transition-colors"
          >
            Create Capital Passport
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-navy-500 text-xs mt-8 italic max-w-lg mx-auto leading-relaxed">
          "Entrepreneurs should not have to choose between being invisible to capital and being naked to platforms."
        </p>
      </div>
    </section>
  );
}
