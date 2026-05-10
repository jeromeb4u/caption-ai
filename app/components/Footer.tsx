import { Twitter, Instagram, Youtube, MessageCircle } from "lucide-react";

const footerLinks = {
  Product: ["Features", "Styles", "Pricing", "Changelog"],
  Company: ["About", "Blog", "Privacy", "Terms"],
};

const socials = [
  { icon: Twitter, label: "Twitter" },
  { icon: MessageCircle, label: "TikTok" },
  { icon: Instagram, label: "Instagram" },
  { icon: Youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <span className="font-bold text-lg text-text">CaptionAI</span>
            </div>
            <p className="text-muted text-sm max-w-xs leading-relaxed">
              AI-powered captions for TikTok, YouTube Shorts, and Instagram
              Reels. Made for creators who want to be seen.
            </p>

            {/* Socials */}
            <div className="flex gap-3 mt-2">
              {socials.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-bg border border-border flex items-center justify-center text-muted hover:text-text hover:border-primary transition-all duration-200"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">
                {group}
              </p>
              <ul className="flex flex-col gap-2">
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted hover:text-text transition-colors duration-200"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>2026 CaptionAI. All rights reserved.</p>
          <p>Built for creators, by creators.</p>
        </div>
      </div>
    </footer>
  );
}
