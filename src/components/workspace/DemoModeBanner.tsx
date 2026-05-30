import { Shield, Sparkles } from "lucide-react";
import { KRAVA_SETUP_STEPS } from "../../lib/krava/kravaClient";

export function DemoModeBanner() {
  return (
    <div className="bg-amber-50 border-b border-amber-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-3 flex-wrap">
        <span className="flex items-center gap-1.5 text-amber-800 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Demo mode
        </span>
        <span className="text-amber-700 text-xs">
          Krava integration is wired and ready. Running with pre-written demo reports for Amani Cold Chain.
        </span>
        <span className="flex items-center gap-1 text-amber-600 text-xs ml-auto">
          <Shield className="w-3 h-3" />
          {KRAVA_SETUP_STEPS.split(".")[0]}.
        </span>
      </div>
    </div>
  );
}
