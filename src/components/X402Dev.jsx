import { motion } from "framer-motion";
import { Bot, ArrowRight, Terminal, Wallet, Zap, Link2 } from "lucide-react";

const FLOW = [
  {
    icon: Terminal,
    title: "Agent calls the endpoint",
    body: "Any AI agent sends a normal HTTP request — no API key, no signup, no account.",
  },
  {
    icon: Zap,
    title: "Server replies 402",
    body: "A PAYMENT-REQUIRED header comes back with the exact USDC amount and Algorand address.",
  },
  {
    icon: Wallet,
    title: "Agent pays on-chain",
    body: "The agent signs a USDC transfer and retries the same request with a PAYMENT-SIGNATURE header.",
  },
  {
    icon: Link2,
    title: "Data returns, settled",
    body: "Server verifies the payment, returns 200 with the data and a PAYMENT-RESPONSE settlement receipt.",
  },
];

const ENDPOINTS = [
  { path: "/weather-risk", desc: "Agrometeorological data + spray-safety verdict" },
  { path: "/mandi-optimize", desc: "Live APMC rate comparison across a radius" },
  { path: "/fertilizer-info", desc: "CIB&RC-matched fertilizer recommendation" },
];

export default function X402Dev() {
  return (
    <section id="developers" className="py-24 bg-soil text-ivory">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <div className="font-mono text-xs tracking-widest uppercase text-wheat-bright mb-3 flex items-center gap-2">
            <Bot size={14} /> For developers &amp; agents
          </div>
          <h2 className="font-display font-semibold text-3xl md:text-4xl">
            x402 isn't optional — it's the foundation.
          </h2>
          <p className="mt-4 text-ivory-soft">
            Every AgriIntel service is really an x402-gated API on Algorand mainnet,
            settled in USDC. WhatsApp and UPI are the farmer-facing layer built on
            top of it. Underneath, any AI agent can call the exact same endpoints
            directly, pay per request, and get data back — no partnership, no API
            key, no human in the loop.
          </p>
        </motion.div>

        {/* flow */}
        <div className="grid md:grid-cols-4 gap-4 mb-14">
          {FLOW.map((f, i) => (
            <div key={f.title} className="flex md:flex-col items-start gap-3 md:gap-0">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-soil-2 border border-ivory/10 rounded-2xl p-5 h-full w-full"
              >
                <div className="w-9 h-9 rounded-lg bg-wheat/15 flex items-center justify-center mb-3">
                  <f.icon className="text-wheat-bright" size={17} />
                </div>
                <span className="font-mono text-[11px] text-wheat-bright/70 block mb-1">STEP {i + 1}</span>
                <h3 className="font-semibold text-sm mb-1.5">{f.title}</h3>
                <p className="text-xs text-ivory-soft leading-relaxed">{f.body}</p>
              </motion.div>
              {i < FLOW.length - 1 && (
                <div className="hidden md:flex justify-center py-2 text-wheat/40">
                  <ArrowRight size={14} className="mx-auto" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* endpoints */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-mono text-xs tracking-widest uppercase text-ivory-soft mb-4">Live endpoints — mainnet</h3>
            <ul className="space-y-3">
              {ENDPOINTS.map((e) => (
                <li key={e.path} className="border border-ivory/10 rounded-xl p-4 bg-soil-2">
                  <span className="font-mono text-sm text-wheat-bright">{e.path}</span>
                  <p className="text-xs text-ivory-soft mt-1">{e.desc}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-ivory-soft/70 leading-relaxed">
              These aren't sandbox/testnet endpoints — payments settle in real USDC on
              Algorand mainnet.
            </p>
          </motion.div>

          {/* protocol illustration */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-soil-2 border border-ivory/10 rounded-2xl p-6 font-mono text-xs leading-relaxed"
          >
            <div className="text-ivory-soft/60 mb-2">POST agriintellect.site/weather-risk</div>
            <div className="text-rust mb-3">← 402 Payment Required</div>
            <div className="text-ivory-soft/80 pl-3 border-l border-ivory/10 mb-4">
              PAYMENT-REQUIRED: {"{ amount, asset: USDC, network: algorand }"}
            </div>
            <div className="text-ivory-soft/60 mb-2">[agent signs + retries with PAYMENT-SIGNATURE]</div>
            <div className="text-neem-bright mb-3">← 200 OK</div>
            <div className="text-ivory-soft/80 pl-3 border-l border-ivory/10">
              {"{ spray_safe: true, delta_t: 4.2 }"}
              <br />
              PAYMENT-RESPONSE: settlement receipt
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
