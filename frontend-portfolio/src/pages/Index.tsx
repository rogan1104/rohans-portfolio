import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/sections/HeroSection';
import { MissionBriefSection } from '@/components/sections/MissionBriefSection';
import { FlightSystemsSection } from '@/components/sections/FlightSystemsSection';
import { FlightLogSection } from '@/components/sections/FlightLogSection';
import { ContactSection } from '@/components/sections/ContactSection';
import CodeStats from '@/components/sections/CodeStats';
import { Footer } from '@/components/Footer';
import { JetNavigator } from '@/components/JetNavigator';
import { ExperienceModeProvider, ExperienceModeToggle } from '@/components/ExperienceMode';
import FAQSection from "@/components/sections/FAQSection";

export default function Index() {
  return (
    <ExperienceModeProvider>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navigation />
        <JetNavigator />

        <main>
          <HeroSection />
          <MissionBriefSection />
          <FlightSystemsSection />
          <CodeStats />     {/* ✅ HERE */}
          <FlightLogSection />
          <ContactSection />
          <FAQSection />
        </main>

        <Footer />
        <ExperienceModeToggle />
      </div>
    </ExperienceModeProvider>
  );
}