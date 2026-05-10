export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      {/* Floating badge */}
      <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 mb-8 text-sm text-muted">
        <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
        Now supporting 30+ languages
      </div>

      {/* Headline */}
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl leading-tight">
        Captions that{" "}
        <span className="text-gradient-primary">get watched.</span>
      </h1>

      {/* Sub */}
      <p className="text-muted text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
        AI-powered captions in 30+ languages and 15 styles. Built for TikTok,
        YouTube Shorts, and Instagram Reels. Write once, rank everywhere.
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-4 mb-16">
        <a
          href="#pricing"
          className="bg-primary hover:brightness-110 active:scale-[0.98] text-white font-semibold px-8 py-4 rounded-btn transition-all duration-200 text-base"
        >
          Start Creating Free
        </a>
        <a
          href="#how-it-works"
          className="border border-border hover:border-primary hover:text-primary text-text font-medium px-8 py-4 rounded-btn transition-all duration-200 text-base"
        >
          See How It Works
        </a>
      </div>

      {/* Preview mockup — floating caption cards */}
      <div className="relative w-full max-w-3xl">
        <div className="bg-surface border border-border rounded-card p-6 text-left">
          <p className="text-xl font-bold leading-snug">
            &ldquo;This is literally the easiest way to add fire captions to your
            videos
            <span className="text-primary"> 🔥 </span>
            No cap.&rdquo;
          </p>
        </div>

        {/* Floating style pills */}
        <div className="absolute -top-4 -right-4 bg-secondary text-white text-xs font-semibold px-3 py-1.5 rounded-full animate-bounce">
          New Style: Neon
        </div>
        <div className="absolute -bottom-4 -left-4 bg-success text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          30+ Languages
        </div>
      </div>
    </section>
  );
}
