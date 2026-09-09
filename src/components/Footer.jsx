import { MoveLeft } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-soil text-ivory-soft pt-14 pb-8 border-t border-ivory/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap justify-between gap-8">
          <div>
            <div className="text-ivory font-display font-semibold text-lg">AgriIntel</div>
            <p className="mt-2 text-sm max-w-[34ch]">
              Weather, mandi, and fertilizer advisory for Maharashtra's farmers — on
              the app they already have.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#services" className="hover:text-wheat-bright transition-colors">Services</a>
            <a href="#how" className="hover:text-wheat-bright transition-colors">How it works</a>
            <a href="#architecture" className="hover:text-wheat-bright transition-colors">Under the hood</a>
            <a href="#developers" className="hover:text-wheat-bright transition-colors">Developers</a>
            <a href="#privacy" className="hover:text-wheat-bright transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-wheat-bright transition-colors">Terms & Conditions</a>
            <a href="#refund" className="hover:text-wheat-bright transition-colors">Refund Policy</a>
            <a href="https://wa.me/+91 8275003280" target="_blank" rel="noopener" className="hover:text-wheat-bright transition-colors">WhatsApp</a>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-ivory/10 flex flex-wrap justify-between gap-2 text-xs text-ivory-soft/70">
          <span>© 2026 AgriIntel. Built for Maharashtra's farmers.</span>
          <span>Contact: 8459320061 | Email : vinitnarayane18@gmail.com</span>
          <span>Contact: 80808 48702 | Email : ishankalhe1@gmail.com</span>
        </div>
      </div>
    </footer>
  );
}
