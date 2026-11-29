import Hero from "../components/Hero";
import Features from "../components/Features";
import Onboarding from "../components/Onboarding";
import AppIntro from "../components/AppIntro";
import Closer from "../components/Closer";
import AppDownload from "../components/AppDownload";

export default function Landing() {
  return (
    <>
      <Hero />
      <Features />
      <Onboarding />
      <AppIntro />
      <Closer />
      <AppDownload />
    </>
  );
}