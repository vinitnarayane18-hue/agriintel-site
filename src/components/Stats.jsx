import { motion } from "framer-motion";
import AnimatedNumber from "./AnimatedNumber.jsx";

const STATS = [
  { value: 7532, suffix: "", label: "government-registered fertilizer & pesticide entries in our reference database" },
  { value: 947, suffix: "", label: "of those, fungicide formulations specifically" },
  { value: 300, suffix: "+", label: "APMC mandis with live daily rate data" },
  { value: 106, suffix: "+", label: "crops covered, from cotton and soybean to pomegranate and grapes" },
  { value: 9, suffix: "", label: "government & university sources cross-checked (ICAR, MPKV, PDKV, VNMKV…)" },
  { value: 3, suffix: "", label: "languages — Marathi, Hindi, English" },
];

export default function Stats() {
  return (
    <section className="bg-parchment-2 py-14 border-y border-wheat/20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-mono uppercase tracking-widest text-ink-soft mb-8"
        >
          Maharashtra-focused rollout — every number below is live in the state we operate in today.
        </motion.p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <div className="font-display font-semibold text-3xl md:text-4xl text-ink">
                <AnimatedNumber value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm text-ink-soft leading-snug max-w-[26ch]">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
