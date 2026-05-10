const testimonials = [
  {
    quote:
      "CaptionAI cut my caption workflow from 45 minutes to under 5. I literally use it every single video now. The hashtag bundle feature alone is worth it.",
    name: "Mia Rodriguez",
    handle: "@miarodriguez",
    platform: "TikTok Creator",
    initials: "MR",
    color: "bg-primary",
  },
  {
    quote:
      "I tried three other caption tools before CaptionAI. The style variety and the batch mode are unreal. Finally something built for creators, not enterprises.",
    name: "Jordan Lee",
    handle: "@jordanlee",
    platform: "YouTube Educator",
    initials: "JL",
    color: "bg-secondary",
  },
  {
    quote:
      "The animated captions look professionally done. My Reels went from 2% engagement to 11% in two weeks. Absolutely keeping this forever.",
    name: "Priya Nair",
    handle: "@priyanair",
    platform: "Instagram Lifestyle",
    initials: "PN",
    color: "bg-success",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Loved by creators
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Join thousands of creators already growing with CaptionAI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, handle, platform, initials, color }) => (
            <div
              key={name}
              className="bg-bg border border-border rounded-card p-6 flex flex-col gap-4 hover:border-primary/40 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#f97316">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p className="text-sm leading-relaxed text-text/90 flex-1">&ldquo;{quote}&rdquo;</p>

              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div className={`w-9 h-9 rounded-full ${color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="text-xs text-muted">{handle}</p>
                  <p className="text-xs text-primary mt-0.5">{platform}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
