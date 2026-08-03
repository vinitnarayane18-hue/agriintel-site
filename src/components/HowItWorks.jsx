import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Send a message",
    body: "Ask in Marathi, Hindi, or English — \"onion rate Nashik\" or \"tomato la early blight zala\" both work.",
  },
  {
    n: "02",
    title: "Share what's needed",
    body: "One tap to share your location for weather or mandi rates. Fertilizer advice just needs your crop and symptom — no location required.",
  },
  {
    n: "03",
    title: "Pay via UPI",
    body: "A UPI payment link appears — PhonePe, GPay, Paytm, or any UPI app. Pay and get your answer instantly.",
  },
  {
    n: "04",
    title: "Get a direct answer",
    body: "A clear reply, in your language, sized for a phone screen — not a research paper you have to decode.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-24 bg-parchment-2">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mb-14"
        >
          <div className="font-mono text-xs tracking-widest uppercase text-rust mb-3">How it works</div>
          <h2 className="font-display font-semibold text-3xl md:text-4xl">Four messages, start to finish.</h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className={`pr-6 ${i < 3 ? "md:border-r md:border-wheat/25" : ""}`}
            >
              <span className="font-mono text-xs tracking-widest text-rust block mb-3">STEP {s.n}</span>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-ink-soft">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
