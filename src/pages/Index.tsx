import HeroSection from "@/components/HeroSection";
import RegisterCard from "@/components/RegisterCard";
import AboutSection from "@/components/AboutSection";
import FrameworkSection from "@/components/FrameworkSection";
import TimelineSection from "@/components/TimelineSection";
import RulesSection from "@/components/RulesSection";
import AwardsSection from "@/components/AwardsSection";
import ResourcesSection from "@/components/ResourcesSection";
import Footer from "@/components/Footer";

const GOOGLE_FORM_URL = "https://forms.google.com/your-form-url";

const Index = () => {
  const handleRegisterClick = () => {
    window.open(GOOGLE_FORM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky register card (desktop) / Fixed bottom bar (mobile) */}
      <RegisterCard />

      {/* Main content */}
      <main className="pb-20 lg:pb-0">
        <HeroSection onRegisterClick={handleRegisterClick} />
        <AboutSection />
        <FrameworkSection />
        <TimelineSection />
        <RulesSection />
        <AwardsSection />
        <ResourcesSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
