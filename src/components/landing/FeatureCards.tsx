import { BarChart3, FileText, Shield } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Private owner analysis",
    description:
      "Understand your revenue, repayment capacity, lender concerns, and financing fit before sharing anything.",
    color: "text-navy-600",
    bg: "bg-navy-50",
  },
  {
    icon: FileText,
    title: "Minimum viable disclosure",
    description:
      "Create a lender memo with only the aggregated fields you approve. Keep raw identifiers private by default.",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
  },
  {
    icon: Shield,
    title: "Krava-powered privacy",
    description:
      "Sensitive AI analysis runs through Krava privacy infrastructure instead of ordinary AI chat.",
    color: "text-gold-700",
    bg: "bg-gold-50",
  },
];

export function FeatureCards() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-slate-500 text-sm uppercase tracking-wide font-medium mb-10">
          What Capital Passport does
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="card p-6 flex flex-col gap-3">
              <div className={`w-10 h-10 rounded-lg ${f.bg} flex items-center justify-center`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
