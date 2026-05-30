import { ArrowRight, BarChart3, FileText, Lock, Shield, Upload } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "1",
    title: "Load your data",
    description: "Use the Amani Cold Chain demo or upload your own mobile-money, invoice, or asset-revenue data.",
  },
  {
    icon: Shield,
    step: "2",
    title: "Private AI analysis",
    description: "Capital Passport sends your data through Krava's private AI infrastructure. Your raw data never leaves the secure analysis environment.",
  },
  {
    icon: BarChart3,
    step: "3",
    title: "Understand your readiness",
    description: "Receive a detailed owner-facing report: revenue trends, repayment capacity, lender concerns, and financing fit.",
  },
  {
    icon: Lock,
    step: "4",
    title: "Choose what to share",
    description: "Use the Minimum Disclosure Builder to select only the aggregated signals a lender needs. Sensitive identifiers are off by default.",
  },
  {
    icon: FileText,
    step: "5",
    title: "Generate lender memo",
    description: "Capital Passport creates a shareable memo with only approved fields, plus a Privacy Receipt showing exactly what was disclosed and withheld.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-4xl mx-auto">
        <p className="text-center text-slate-500 text-sm uppercase tracking-wide font-medium mb-2">
          How it works
        </p>
        <h2 className="text-center text-2xl font-bold text-slate-900 mb-10">
          Share the signal, not the surveillance.
        </h2>
        <div className="flex flex-col gap-4">
          {steps.map((s, i) => (
            <div key={s.step} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-9 h-9 rounded-full bg-navy-900 text-white flex items-center justify-center text-xs font-bold">
                {s.step}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <s.icon className="w-4 h-4 text-navy-600" />
                  <h3 className="font-semibold text-slate-900 text-sm">{s.title}</h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{s.description}</p>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight className="w-4 h-4 text-slate-300 flex-shrink-0 mt-2 hidden" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
