import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Services from "./components/Services.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Architecture from "./components/Architecture.jsx";
import X402Dev from "./components/X402Dev.jsx";
import WhoUses from "./components/WhoUses.jsx";
import Privacy from "./components/Privacy.jsx";
import Terms from "./components/Terms.jsx";
import Refund from "./components/Refund.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <Architecture />
      <X402Dev />
      <WhoUses />
      <Privacy />
      <Terms />
      <Refund />
      <Footer />
    </div>
  );
}
