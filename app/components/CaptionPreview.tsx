"use client";

import { useState } from "react";
import { Download, Languages, Sparkles, Hash, Layers, Zap } from "lucide-react";

const styles = [
  "Minimal",
  "Bold",
  "Animated",
  "Neon",
  "Retro",
  "Elegant",
  "Punchy",
  "Soft",
  "Electric",
  "Vintage",
  "Glitch",
  "Cinematic",
  "Handwritten",
  "Typo Bold",
  "Emoji Mix",
];

const platforms = ["TikTok", "YouTube", "Instagram"];

export default function CaptionPreview() {
  const [transcript, setTranscript] = useState(
    "This hack changed everything for me. I've been creating content for three years and I never knew I was doing it wrong the whole time. Watch till the end — you're going to want to try this immediately."
  );
  const [selectedStyle, setSelectedStyle] = useState("Animated");
  const [activePlatform, setActivePlatform] = useState("TikTok");

  return (
    <section id="preview" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Try it yourself
          </h2>
          <p className="text-muted max-w-lg mx-auto">
            Paste your transcript, pick a style, and see the magic happen.
          </p>
        </div>

        <div className="bg-surface border border-border rounded-card p-6 md:p-8">
          {/* Platform tabs */}
          <div className="flex gap-3 mb-6">
            {platforms.map((p) => (
              <button
                key={p}
                onClick={() => setActivePlatform(p)}
                className={`text-sm font-medium px-4 py-2 rounded-btn transition-all duration-200 ${
                  activePlatform === p
                    ? "bg-primary text-white"
                    : "bg-bg border border-border text-muted hover:text-text"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Transcript input */}
          <div className="mb-6">
            <label className="text-sm font-medium text-muted mb-2 block">
              Paste your transcript
            </label>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              className="w-full bg-bg border border-border rounded-input px-4 py-3 text-sm text-text placeholder-muted resize-none focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all duration-200 min-h-[100px]"
              placeholder="Paste your transcript here..."
            />
          </div>

          {/* Style selector */}
          <div className="mb-6">
            <label className="text-sm font-medium text-muted mb-2 block">
              Pick a caption style
            </label>
            <div className="flex gap-2 flex-wrap">
              {styles.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedStyle(s)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-200 ${
                    selectedStyle === s
                      ? "bg-primary border-primary text-white"
                      : "bg-bg border-border text-muted hover:border-primary hover:text-text"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="rounded-card overflow-hidden bg-bg border border-border">
            {/* Mock video area */}
            <div className="aspect-video bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] flex items-center justify-center relative">
              <p className="text-center text-sm text-muted px-8">
                Captions render here
              </p>

              {/* Simulated caption overlay */}
              <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2">
                <div
                  className={`${
                    selectedStyle === "Animated"
                      ? "bg-primary/90 text-white px-4 py-2 rounded-lg text-base font-bold animate-pulse"
                      : selectedStyle === "Neon"
                      ? "bg-transparent text-[#39ff14] px-4 py-2 text-lg font-bold tracking-wider"
                      : selectedStyle === "Minimal"
                      ? "bg-black/60 text-white px-4 py-2 rounded text-sm font-medium"
                      : selectedStyle === "Bold"
                      ? "bg-secondary text-white px-4 py-2 rounded text-base font-extrabold"
                      : "bg-primary/80 text-white px-4 py-2 rounded text-base font-bold"
                  } max-w-xl text-center`}
                >
                  {transcript.slice(0, 60)}
                  {transcript.length > 60 ? "..." : ""}
                </div>
              </div>

              {/* Platform badge */}
              <div className="absolute top-4 right-4 bg-surface/80 backdrop-blur-sm border border-border rounded-full px-3 py-1 text-xs font-medium text-muted">
                {activePlatform} Ready
              </div>
            </div>

            {/* Action bar */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <span className="text-xs text-muted">
                Style:{" "}
                <span className="text-text font-medium">{selectedStyle}</span>
              </span>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 text-xs font-medium text-muted hover:text-primary transition-colors px-3 py-1.5 border border-border rounded-btn hover:border-primary">
                  <Sparkles size={12} />
                  Regenerate
                </button>
                <button className="flex items-center gap-1.5 text-xs font-medium bg-primary hover:brightness-110 text-white px-3 py-1.5 rounded-btn transition-all duration-200">
                  <Download size={12} />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
