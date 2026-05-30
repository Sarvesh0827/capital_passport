import { ArrowRight, FileText, Lock, Shield } from "lucide-react";

export function PrivacyArchitectureCard() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-navy-950">
      <div className="max-w-4xl mx-auto">
        <p className="text-center text-navy-400 text-xs uppercase tracking-widest font-medium mb-2">
          Privacy architecture
        </p>
        <h2 className="text-center text-2xl font-bold text-white mb-2">
          Your private analysis can be detailed.
        </h2>
        <p className="text-center text-navy-300 text-sm mb-10">
          Your lender memo does not have to be.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          {/* Private analysis */}
          <div className="rounded-xl border border-navy-700 bg-navy-900 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wide">
                Private owner report
              </span>
            </div>
            <ul className="space-y-1.5">
              {[
                "Full revenue trend",
                "Cash-flow deep dive",
                "Repayment capacity estimate",
                "Lender concerns",
                "60-day improvement plan",
                "All data fields",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-navy-200 text-xs">
                  <Lock className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-navy-500 text-xs mt-3 italic">For your eyes only — via Krava</p>
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <div className="flex flex-col items-center gap-2">
              <ArrowRight className="w-6 h-6 text-gold-400 rotate-90 sm:rotate-0" />
              <span className="text-gold-500 text-xs font-semibold text-center">
                You choose what<br />to share →
              </span>
            </div>
          </div>

          {/* Shareable memo */}
          <div className="rounded-xl border border-navy-600 bg-navy-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-gold-400" />
              <span className="text-gold-400 text-xs font-semibold uppercase tracking-wide">
                Shareable lender memo
              </span>
            </div>
            <ul className="space-y-1.5">
              {[
                "Business name ✓",
                "Country & sector ✓",
                "Revenue range ✓",
                "Cash-flow summary ✓",
                "Repayment discipline ✓",
                "Risk mitigants ✓",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-navy-200 text-xs">
                  <span className="w-3 h-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
              <li className="flex items-center gap-2 text-navy-500 text-xs line-through">
                <span className="w-3 h-3 flex-shrink-0" />
                Customer names — withheld
              </li>
              <li className="flex items-center gap-2 text-navy-500 text-xs line-through">
                <span className="w-3 h-3 flex-shrink-0" />
                Phone numbers — withheld
              </li>
              <li className="flex items-center gap-2 text-navy-500 text-xs line-through">
                <span className="w-3 h-3 flex-shrink-0" />
                Raw transactions — withheld
              </li>
            </ul>
            <p className="text-navy-400 text-xs mt-3 italic">Minimum viable disclosure</p>
          </div>
        </div>
      </div>
    </section>
  );
}
