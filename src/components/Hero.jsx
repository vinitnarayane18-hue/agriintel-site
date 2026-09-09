import { motion } from "framer-motion";
import { Wind, Droplets, ArrowRight, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-soil text-ivory pt-16 pb-0">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 15% -10%, rgba(214,164,25,0.18), transparent 55%), radial-gradient(ellipse at 100% 15%, rgba(46,95,122,0.20), transparent 45%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-widest uppercase text-wheat-bright mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-neem-bright shadow-[0_0_0_3px_rgba(78,135,96,0.25)] animate-pulse" />
            Live on WhatsApp
            <span className="text-ivory-soft/50">·</span>
            <span className="inline-flex items-center gap-1 text-ivory-soft normal-case tracking-normal font-body">
              <MapPin size={12} /> Maharashtra, for now
            </span>
          </div>

          <h1 className="font-display font-semibold text-4xl md:text-5xl leading-tight">
            Your field just got <span className="text-wheat-bright">a signal.</span>
          </h1>

          <p className="mt-5 text-ivory-soft text-lg max-w-md">
            Agrometeorological weather, current-day mandi rates, and government-registered
            fertilizer advice — sent straight to the WhatsApp you already use.
            No app to install, no login, no office visit.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/+91 8275003280"
              target="_blank"
              rel="noopener"
              className="group px-6 py-3 rounded-full bg-wheat text-soil font-semibold hover:shadow-lg hover:shadow-wheat/30 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              Message us on WhatsApp
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="px-6 py-3 rounded-full border border-ivory/20 hover:border-wheat-bright/60 transition-colors text-sm">
              See what we offer
            </a>
          </div>

          <p className="mt-5 text-sm text-ivory-soft/80">
            Marathi, Hindi &amp; English · Ask your question free — pay only when you want the full report
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          whileHover={{ y: -4 }}
          className="bg-soil-2 border border-ivory/10 rounded-2xl p-6 font-mono text-sm text-ivory-soft"
        >
          <div className="flex justify-between text-ivory text-xs tracking-wider uppercase pb-3 mb-4 border-b border-ivory/10">
            <span>Spray Safety Check</span>
            <span className="text-neem-bright flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neem-bright animate-pulse" /> live
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-ivory-soft"><Wind size={15} /> Wind speed</span>
              <span>under 15 km/h</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-ivory-soft"><Droplets size={15} /> Rain chance</span>
              <span>under 2mm expected</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-ivory/10">
              <span className="text-ivory-soft">Delta-T (spray index)</span>
              <span className="text-neem-bright font-semibold">2–8°C · optimal</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-ivory-soft">Verdict</span>
              <span className="text-neem-bright font-semibold">Safe to spray</span>
            </div>
          </div>

          <p className="mt-5 pt-4 border-t border-ivory/10 text-xs text-ivory-soft/70 leading-relaxed">
            Agrometeorological data — wind, humidity and rain checked together as a
            Delta-T calculation, not a generic "sunny/cloudy" weather-app reading.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
