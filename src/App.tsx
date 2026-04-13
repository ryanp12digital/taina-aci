import { Header } from "./components/layout/Header";
import { WhatsAppFloat } from "./components/layout/WhatsAppFloat";
import { HeroSection } from "./components/sections/HeroSection";
import { PainSection } from "./components/sections/PainSection";
import { SolutionSection } from "./components/sections/SolutionSection";
import { SocialProofSection } from "./components/sections/SocialProofSection";
import { QuizSection } from "./components/sections/QuizSection";
import { FinalCtaSection } from "./components/sections/FinalCtaSection";

function App() {
  return (
    <>
      <Header />
      <main className="ta-main">
        <HeroSection />
        <PainSection />
        <SolutionSection />
        <SocialProofSection />
        <QuizSection />
        <FinalCtaSection />
      </main>
      <WhatsAppFloat />
    </>
  );
}

export default App;
