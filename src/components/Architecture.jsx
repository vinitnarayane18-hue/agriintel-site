import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CloudRain, LineChart, Leaf, Database, Tag, Sparkles,
  MapPin, Calculator, MessageSquareText, Radar, ArrowRightLeft,
  ArrowRight, MessageCircle, ShieldCheck,
} from "lucide-react";

const TABS = [
  {
    key: "weather",
    label: "Weather",
    icon: CloudRain,
    color: "text-monsoon",
    bg: "bg-monsoon/10",
    border: "border-monsoon/30",
    pipeline: [
      { icon: MapPin, title: "Location received", body: "Farmer shares location, or names their village directly." },
      { icon: Radar, title: "Agrometeorological fetch", body: "Wind, humidity and rainfall pulled for that exact point — not a district-wide average." },
      { icon: Calculator, title: "Delta-T + GDD calculated", body: "Spray-safety verdict and Growing Degree Day progress computed together, not separately." },
      { icon: MessageSquareText, title: "Plain-language reply", body: "Gemini turns the numbers into one clear verdict, in the farmer's own language." },
    ],
    chat: [
      { from: "in", text: "soybean la paus yeil ka pudhe 7 diwas?" },
      { from: "out", text: "📍 तुमचे स्थान एकदा शेअर करा" },
      { from: "in", text: "[location shared]" },
      { from: "out", text: "✅ पुढील 7 दिवसांत 3 दिवस पाऊस अपेक्षित…" },
    ],
  },
  {
    key: "mandi",
    label: "Mandi Rates",
    icon: LineChart,
    color: "text-rust",
    bg: "bg-rust/10",
    border: "border-rust/30",
    pipeline: [
      { icon: MapPin, title: "Crop + radius set", body: "Farmer names a crop, and a search radius (or just shares location for a default range)." },
      { icon: Database, title: "Live APMC lookup", body: "Current-day rates pulled across all 300+ mandis we track within that radius." },
      { icon: ArrowRightLeft, title: "Nearest-mandi comparison", body: "Rates ranked so the farmer can see if travelling further actually pays more." },
      { icon: MessageSquareText, title: "Plain-language reply", body: "Best 2–3 options summarised in one message, in the farmer's own language." },
    ],
    chat: [
      { from: "in", text: "kanda cha bhav Nashik jawal?" },
      { from: "out", text: "📍 तुमचे स्थान किंवा त्रिज्या (km) सांगा" },
      { from: "in", text: "[location shared — 25km]" },
      { from: "out", text: "✅ Lasalgaon ₹1,840/q सर्वात जास्त — Pimpalgaon पेक्षा ₹80 जास्त" },
    ],
  },
  {
    key: "fertilizer",
    label: "Fertilizer",
    icon: Leaf,
    color: "text-neem",
    bg: "bg-neem/10",
    border: "border-neem/30",
    pipeline: [
      { icon: Database, title: "Layer 1 — Government data", body: "Crop + symptom matched against 7,532 CIB&RC registered entries (947 of them fungicides)." },
      { icon: Tag, title: "Layer 2 — Brand translation", body: "The technical entry (e.g. \"Carbendazim 50% WP\") matched to the market brand name." },
      { icon: Sparkles, title: "Layer 3 — Plain-language advice", body: "Gemini explains dosage and precautions simply — no location needed for this one." },
    ],
    chat: [
      { from: "in", text: "tomato la early blight zala, kay karu?" },
      { from: "out", text: "Confirm crop: Tomato?" },
      { from: "in", text: "hoy" },
      { from: "out", text: "✅ Bavistin (Carbendazim 50% WP) — 1.25kg/750L.\n⚠️ 6 दिवस आधी फवारणी टाळा (harvest)." },
    ],
  },
];

export default function Architecture() {
  const [active, setActive] = useState("weather");
  const tab = TABS.find((t) => t.key === active);

  return (
    <section id="architecture" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-10"
        >
          <div className="font-mono text-xs tracking-widest uppercase text-rust mb-3">Under the hood</div>
          <h2 className="font-display font-semibold text-3xl md:text-4xl">
            How each answer actually gets built.
          </h2>
          <p className="mt-4 text-ink-soft">
            Every service runs its own pipeline — pick one to see how it works.
          </p>
        </motion.div>

        {/* tab switcher */}
        <div className="flex flex-wrap gap-2 mb-10">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                active === t.key ? "text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              {active === t.key && (
                <motion.span
                  layoutId="tab-bg"
                  className={`absolute inset-0 rounded-full ${t.bg} border ${t.border}`}
                  transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                />
              )}
              <t.icon size={16} className={`relative ${active === t.key ? t.color : ""}`} />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {/* pipeline */}
            <div className="grid md:grid-cols-4 gap-4 mb-14">
              {tab.pipeline.map((step, i) => (
                <div key={step.title} className="flex md:flex-col items-start gap-3 md:gap-0">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className={`bg-ivory border ${tab.border} rounded-2xl p-5 h-full w-full`}
                  >
                    <div className={`w-9 h-9 rounded-lg ${tab.bg} flex items-center justify-center mb-3`}>
                      <step.icon className={tab.color} size={17} />
                    </div>
                    <h3 className="font-semibold text-sm mb-1.5">{step.title}</h3>
                    <p className="text-xs text-ink-soft leading-relaxed">{step.body}</p>
                  </motion.div>
                  {i < tab.pipeline.length - 1 && (
                    <div className="hidden md:flex justify-center py-2 text-wheat/50">
                      <ArrowRight size={14} className="mx-auto" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* chat mock for active tab */}
            <div className="bg-soil rounded-2xl p-6 font-mono text-sm max-w-md">
              <div className="flex items-center gap-2 text-ivory-soft text-xs mb-4 pb-3 border-b border-ivory/10">
                <MessageCircle size={14} /> Sample conversation — {tab.label}
              </div>
              <div className="space-y-2.5">
                {tab.chat.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.15 + i * 0.1 }}
                    className={`rounded-xl px-4 py-2.5 max-w-[88%] text-[13px] whitespace-pre-line ${
                      m.from === "in"
                        ? "bg-ivory text-ink rounded-bl-sm"
                        : `${tab.bg} text-ivory rounded-br-sm ml-auto`
                    }`}
                  >
                    {m.text}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* shared infra note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 flex flex-col md:flex-row gap-4"
        >
          <div className="flex-1 bg-parchment-2 border border-wheat/25 rounded-xl p-5 flex gap-3">
            <ShieldCheck className="text-neem shrink-0" size={20} />
            <p className="text-sm text-ink-soft">
              All three pipelines share the same trust layer: WhatsApp Cloud API for
              delivery, Redis for short-lived session memory, and signature-verified
              webhooks for every payment.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
