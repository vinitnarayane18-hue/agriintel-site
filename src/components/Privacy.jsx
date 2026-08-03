import { motion } from "framer-motion";
import { Fingerprint, Timer, ShieldCheck, Ban } from "lucide-react";

const POINTS = [
  {
    icon: Fingerprint,
    title: "Your phone number is hashed, not stored in plain text",
    body: "We keep a one-way hash for consent records — never your raw WhatsApp number in our long-term logs.",
  },
  {
    icon: Timer,
    title: "Conversation data expires in 15 minutes",
    body: "Crop, location and query details live in temporary session memory and are automatically cleared — they're not kept once your session ends.",
  },
  {
    icon: ShieldCheck,
    title: "We ask before we process",
    body: 'Starting a chat records your consent, in line with DPDP Act requirements. You can withdraw it any time by messaging "delete my data".',
  },
  {
    icon: Ban,
    title: "No advertising, no data resale",
    body: "Your data is used only to answer your query and process payment for it — never sold, never used to target ads.",
  },
];

const SHARED_WITH = [
  ["Meta (WhatsApp)", "to deliver messages"],
  ["Google Gemini", "to generate the plain-language answer"],
  ["Razorpay", "to process UPI/card payments"],
  ["Algorand network", "for optional USDC micropayments — a public, pseudonymous blockchain by design"],
];

export default function Privacy() {
  return (
    <section id="privacy" className="py-24 bg-soil text-ivory">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1.1fr_0.9fr] gap-14">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <div className="font-mono text-xs tracking-widest uppercase text-wheat-bright mb-3">Privacy &amp; data</div>
            <h2 className="font-display font-semibold text-3xl md:text-4xl">What we collect, and what we don't.</h2>
            <p className="mt-4 text-ivory-soft max-w-lg">
              Built around India's Digital Personal Data Protection Act, 2023 (DPDP
              Act) — collect only what's needed, keep it only as long as it's needed.
            </p>
          </motion.div>

          <div className="space-y-6">
            {POINTS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex gap-4 pb-6 border-b border-ivory/10 last:border-0"
              >
                <p.icon className="text-wheat-bright shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-ivory">{p.title}</h4>
                  <p className="text-sm text-ivory-soft mt-1">{p.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-soil-2 border border-ivory/10 rounded-2xl p-7 h-fit"
        >
          <h4 className="font-mono text-xs tracking-widest uppercase text-ivory mb-4">Data shared with, and why</h4>
          <ul className="space-y-3">
            {SHARED_WITH.map(([who, why]) => (
              <li key={who} className="text-sm">
                <span className="font-mono font-semibold text-ivory">{who}</span>
                <span className="text-ivory-soft"> — {why}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 pt-5 border-t border-ivory/10 text-xs text-ivory-soft/70 leading-relaxed">
            This page describes our technical safeguards in plain language, for
            transparency and Meta Business verification purposes. It is not a
            substitute for formal legal advice on DPDP Act compliance.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
