import React from 'react';

export default function Terms() {
  return (
    <section id="terms" className="py-24 bg-soil text-ivory min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="font-display font-semibold text-4xl mb-8">Terms & Conditions</h1>
        
        <div className="bg-soil-2 border border-ivory/10 rounded-2xl p-8 space-y-6 text-ivory-soft leading-relaxed">
          <p>Last updated: August 2026</p>
          
          <h2 className="text-xl font-bold text-wheat-bright mt-6">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the AgriIntel WhatsApp bot and API services, you agree to be bound by these Terms and Conditions.
          </p>

          <h2 className="text-xl font-bold text-wheat-bright mt-6">2. Service Description</h2>
          <p>
            AgriIntel provides AI-driven agricultural intelligence, including but not limited to crop disease identification and fertilizer recommendations, via WhatsApp and web APIs. Our services are charged on a per-request basis.
          </p>

          <h2 className="text-xl font-bold text-wheat-bright mt-6">3. Disclaimer of Liability (Agricultural Advice)</h2>
          <p>
            The information provided by AgriIntel is generated using Artificial Intelligence and aggregated government/agricultural data. While we strive for accuracy, farming involves unpredictable variables (weather, soil conditions, etc.). <strong>The recommendations provided are for informational purposes only.</strong> AgriIntel and its creators are not liable for any crop failure, financial loss, or agricultural damage resulting from the use of our recommendations. Always consult with local agricultural experts or Krishi Vigyan Kendra before applying chemicals or fertilizers.
          </p>

          <h2 className="text-xl font-bold text-wheat-bright mt-6">4. Payments</h2>
          <p>
            Payments are processed securely via third-party gateways (Razorpay) or blockchain protocols (Algorand). By initiating a transaction, you agree to the pricing displayed at the time of your request.
          </p>

          <h2 className="text-xl font-bold text-wheat-bright mt-6">5. Service Delays & Technical Issues</h2>
          <p>
            In the event of a server-side failure, network disruption, or any technical issue on our end, the delivery of your requested data or reports may be delayed. By using our service, you explicitly acknowledge and agree that any pending data affected by such technical issues will be processed and delivered to you within 5 to 7 business days once our operations are fully restored.
          </p>
        </div>
      </div>
    </section>
  );
}
