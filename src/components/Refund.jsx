import React from 'react';

export default function Refund() {
  return (
    <section className="py-24 bg-soil text-ivory min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="font-display font-semibold text-4xl mb-8">Refund & Cancellation Policy</h1>
        
        <div className="bg-soil-2 border border-ivory/10 rounded-2xl p-8 space-y-6 text-ivory-soft leading-relaxed">
          <p>Last updated: August 2026</p>
          
          <h2 className="text-xl font-bold text-wheat-bright mt-6">1. No Refund Policy</h2>
          <p>
            AgriIntel provides digital services, including instant agricultural data, weather risk reports, crop disease diagnosis, and fertilizer recommendations delivered directly via WhatsApp or API. Due to the immediate and digital nature of these services, all sales are final. Once a payment is processed and the data is generated, we strictly <strong>do not offer any refunds, returns, or exchanges</strong>.
          </p>

          <h2 className="text-xl font-bold text-wheat-bright mt-6">2. Cancellations</h2>
          <p>
            Our services operate strictly on a pay-per-request (pay-as-you-go) model. There are no recurring subscriptions to cancel. You only pay for the specific query or data you request at that exact moment.
          </p>

          <h2 className="text-xl font-bold text-wheat-bright mt-6">3. Technical Failures</h2>
          <p>
            In the rare event that your money is deducted from your bank account or UPI app, but the service/report is not delivered to your WhatsApp due to a technical error on our servers, the deducted amount will automatically be refunded to your original payment method by our payment gateway partner within 5 to 7 business days.
          </p>
        </div>
      </div>
    </section>
  );
}
