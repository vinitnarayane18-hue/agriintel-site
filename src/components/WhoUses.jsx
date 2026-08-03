import { motion } from "framer-motion";
import { Sprout, Users } from "lucide-react";

export default function WhoUses() {
  return (
    <section className="py-24 bg-parchment-2">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mb-12"
        >
          <div className="font-mono text-xs tracking-widest uppercase text-rust mb-3">Who uses this</div>
          <h2 className="font-display font-semibold text-3xl md:text-4xl">
            Built for farmers — useful for anyone who works alongside them.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: Sprout,
              title: "Farmers",
              body: "Message us directly, on your own phone. Every conversation is independent, so a household can ask about different crops without the sessions mixing up.",
            },
            {
              icon: Users,
              title: "Krishi Sevaks & Input Dealers",
              body: "Field agents and dealers can save the number and ask on behalf of farmers who don't have a smartphone handy nearby — each query is handled the same way, whoever's typing.",
            },
          ].map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-ivory border border-wheat/25 rounded-2xl p-7"
            >
              <c.icon className="text-neem mb-3" size={24} />
              <h3 className="font-semibold text-lg mb-2">{c.title}</h3>
              <p className="text-sm text-ink-soft">{c.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
