import { motion } from "framer-motion";
import { CloudRain, LineChart, Leaf, Check } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-2xl mb-14"
        >
          <div className="font-mono text-xs tracking-widest uppercase text-rust mb-3">What we send</div>
          <h2 className="font-display font-semibold text-3xl md:text-4xl">
            Three decisions every farmer makes each week — answered with current data.
          </h2>
          <p className="mt-4 text-ink-soft">
            Every reply is pulled fresh for that conversation. Nothing is served from a
            cached report written days ago.
          </p>
        </motion.div>

        {/* WEATHER */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          whileHover={{ x: 2 }}
          className="grid md:grid-cols-[0.9fr_1.1fr] gap-8 items-start mb-16 pb-16 border-b border-wheat/20"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-monsoon/10 flex items-center justify-center mb-4">
              <CloudRain className="text-monsoon" size={22} />
            </div>
            <span className="inline-block font-mono text-xs uppercase tracking-wide text-monsoon bg-monsoon/10 px-2.5 py-1 rounded mb-3">
              Agrometeorological Weather
            </span>
            <h3 className="font-display font-semibold text-2xl">Not a forecast app — a farm-decision tool.</h3>
            <p className="mt-3 text-ink-soft">
              This isn't the same "70% chance of rain" your phone already shows. We
              use agrometeorological data — the crop-specific reading of wind,
              humidity and rainfall together — to give a direct spray-safety verdict
              (a Delta-T calculation agronomists actually use), plus Growing Degree
              Day tracking so you know how your crop's development compares to a
              normal season.
            </p>
          </div>
          <ul className="space-y-3">
            {[
              "Hyperlocal — read for your village, not your district",
              "Spray-safety verdict: wind, humidity and rain checked together, not one at a time",
              "GDD (Growing Degree Days) tracked against your sowing date",
              "Rain alerts before an unexpected shower ruins a harvest day",
            ].map((f) => (
              <li key={f} className="flex gap-3 text-sm text-ink-soft">
                <Check size={16} className="text-monsoon mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* MANDI */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          whileHover={{ x: 2 }}
          className="grid md:grid-cols-[0.9fr_1.1fr] gap-8 items-start mb-16 pb-16 border-b border-wheat/20"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-rust/10 flex items-center justify-center mb-4">
              <LineChart className="text-rust" size={22} />
            </div>
            <span className="inline-block font-mono text-xs uppercase tracking-wide text-rust bg-rust/10 px-2.5 py-1 rounded mb-3">
              Mandi Rates
            </span>
            <h3 className="font-display font-semibold text-2xl">Know today's rate before a trader quotes you one.</h3>
            <p className="mt-3 text-ink-soft">
              We look up current-day rates for your crop across 300+ APMC mandis we
              track live, within a radius you choose — not just the one mandi that
              happens to be closest. That means you can see, in one message, whether
              it's worth the extra travel to sell 20km further away for a better
              price.
            </p>
          </div>
          <ul className="space-y-3">
            {[
              "Live daily rates across 300+ tracked APMC mandis — checked fresh for every query",
              "Compares every mandi within your chosen radius, not just the nearest one",
              "Works crop-by-crop, or in discovery mode if you're deciding what to sell",
              "Helps you walk in knowing your crop's real worth, before a middleman names a price",
              "Same rate data whether you ask by typing your crop or by sharing your location",
            ].map((f) => (
              <li key={f} className="flex gap-3 text-sm text-ink-soft">
                <Check size={16} className="text-rust mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* FERTILIZER */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          whileHover={{ x: 2 }}
          className="grid md:grid-cols-[0.9fr_1.1fr] gap-8 items-start"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-neem/10 flex items-center justify-center mb-4">
              <Leaf className="text-neem" size={22} />
            </div>
            <span className="inline-block font-mono text-xs uppercase tracking-wide text-neem bg-neem/10 px-2.5 py-1 rounded mb-3">
              Fertilizer &amp; Crop Protection
            </span>
            <h3 className="font-display font-semibold text-2xl">The product by the name you'll find in the shop.</h3>
            <p className="mt-3 text-ink-soft">
              Tell us your crop and what's wrong with it — no location needed here.
              We match it against India's official CIB&amp;RC registered database,
              then translate the technical entry into the market brand name farmers
              actually recognise, the correct dose, and what to avoid so the crop
              isn't damaged by overdosing or the wrong timing.
            </p>
          </div>
          <ul className="space-y-3">
            {[
              "Matched against 7,532 government-registered entries — 947 of them fungicide formulations — across 106+ crops",
              "Chemical name translated to a real market brand (e.g. \"Bavistin\", not \"Carbendazim 50% WP\")",
              "Correct dose, dilution and pre-harvest waiting period, straight from the registration data",
              "Clear \"what to avoid\" guidance — overdosing, wrong weather, mixing incompatible chemicals",
              "Cross-checked against Maharashtra's agricultural universities where available",
            ].map((f) => (
              <li key={f} className="flex gap-3 text-sm text-ink-soft">
                <Check size={16} className="text-neem mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
