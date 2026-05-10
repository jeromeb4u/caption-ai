import {
  Languages,
  Palette,
  Sparkles,
  Hash,
  Layers,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Languages,
    title: "30+ Languages",
    desc: "Auto-detect and caption in any language. English, Spanish, French, German, Hindi, Japanese, and 25 more.",
  },
  {
    icon: Palette,
    title: "15 Caption Styles",
    desc: "From clean minimal to bold animated. Each style tuned for maximum readability and engagement.",
  },
  {
    icon: Sparkles,
    title: "Animated Captions",
    desc: "Subtitle-style captions with perfect timing. Keyframe-accurate SRT and VTT export.",
  },
  {
    icon: Hash,
    title: "Hashtag Bundles",
    desc: "AI-generated hashtag groups matched to your content topic. Plug-and-play for every post.",
  },
  {
    icon: Layers,
    title: "Platform Optimization",
    desc: "Automatic crop and ratio settings for TikTok (9:16), YouTube Shorts (9:16), and Instagram Reels (4:5).",
  },
  {
    icon: Zap,
    title: "Batch Captioning",
    desc: "Process up to 50 videos at once. Upload a folder, pick your style, and download in minutes.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
            Features
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to rank
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Built by creators, for creators. Every feature is designed to get your
            content seen and watched.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-bg border border-border rounded-card p-6 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon size={20} className="text-primary" />
              </div>
              <h3 className="font-bold text-base mb-2">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
