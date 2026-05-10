import { FileText, Palette, Download } from "lucide-react";

const steps = [
  {
    icon: FileText,
    num: "01",
    title: "Paste Transcript or Upload",
    desc: "Drop in a plain text transcript, SRT file, or VTT file. Works with any video length.",
  },
  {
    icon: Palette,
    num: "02",
    title: "Pick Your Caption Style",
    desc: "Choose from 15 curated styles. Filter by mood, platform, or language in seconds.",
  },
  {
    icon: Download,
    num: "03",
    title: "Download & Post",
    desc: "Export as SRT, VTT, or burn-in video. One click to add captions to your workflow.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
            How It Works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Three steps to fire captions
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            From transcript to polished captions in under 60 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(({ icon: Icon, num, title, desc }, i) => (
            <div key={title} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-border z-0" />
              )}

              <div className="relative z-10 flex flex-col items-center text-center bg-surface border border-border rounded-card p-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon size={22} className="text-primary" />
                </div>
                <span className="text-primary/40 text-5xl font-extrabold absolute top-4 right-4 opacity-20">
                  {num}
                </span>
                <h3 className="font-bold text-base mb-2">{title}</h3>
                <p className="text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
