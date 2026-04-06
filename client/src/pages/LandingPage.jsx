import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import CallToAction from "../components/landing/CallToAction";

export default function LandingPage() {
  return (
    <div className="pt-14">
      <Hero />
      <Features />
      <HowItWorks />
      <CallToAction />
    </div>
  );
}
