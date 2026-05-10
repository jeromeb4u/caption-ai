import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$0",
    period: "/mo",
    tagline: "Just getting started",
    features: [
      "10 captions / month",
      "3 caption styles",
      "5 languages",
      "SRT export only",
      "Watermark on exports",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$12",
    period: "/mo",
    tagline: "For growing creators",
    features: [
      "50 captions / month",
      "All 15 caption styles",
      "30+ languages",
      "SRT, VTT & burn-in export",
      "Hashtag bundles",
      "No watermark",
    ],
    cta: "Start Creating",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    tagline: "For pros and teams",
    features: [
      "Unlimited captions",
      "All 15 caption styles",
      "30+ languages",
      "Batch captioning (50 at once)",
      "Commercial usage rights",
      "Priority support",
      "Custom brand presets",
    ],
    cta: "Go Pro",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
            Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple, honest pricing
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Start free. Upgrade when you need more. No hidden fees, ever.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map(({ name, price, period, tagline, features, cta, highlighted }) => (
            <div
              key={name}
              className={`rounded-card p-6 flex flex-col gap-5 border transition-all duration-300 ${
                highlighted
                  ? "bg-primary/5 border-primary/40 relative"
                  : "bg-surface border-border hover:border-primary/30"
              }`}
            >
              {highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div>
                <p className="text-sm font-semibold text-primary mb-1">{name}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">{price}</span>
                  <span className="text-muted text-sm">{period}</span>
                </div>
                <p className="text-muted text-sm mt-1">{tagline}</p>
              </div>

              <ul className="flex flex-col gap-2.5 flex-1">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check size={14} className="text-success flex-shrink-0" />
                    <span className="text-text/80">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`block text-center text-sm font-semibold px-6 py-3 rounded-btn transition-all duration-200 ${
                  highlighted
                    ? "bg-primary hover:brightness-110 text-white"
                    : "bg-surface hover:bg-primary hover:text-white border border-border hover:border-primary"
                }`}
              >
                {cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
