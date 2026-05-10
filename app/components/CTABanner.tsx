export default function CTABanner() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto bg-primary rounded-card p-10 md:p-14 text-center relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-white/5" />

        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to get watched?
          </h2>
          <p className="text-white/80 text-base mb-8 max-w-lg mx-auto">
            Join 50,000+ creators already using CaptionAI. No credit card
            required.
          </p>
          <a
            href="#pricing"
            className="inline-flex bg-white hover:brightness-95 active:scale-[0.98] text-primary font-bold px-8 py-4 rounded-btn transition-all duration-200"
          >
            Start for Free
          </a>
        </div>
      </div>
    </section>
  );
}
