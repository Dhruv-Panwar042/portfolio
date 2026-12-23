import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import ProjectsSection from "@/components/ProjectsSection";
import DSASection from "@/components/DSASection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CyberDock from "@/components/CyberDock";

export default function Home() {
  return (
    <main className="min-h-screen text-slate-100 flex flex-col relative z-10 pb-24">
      <Navbar />
      <Hero />
      <StatsBar />
      <ProjectsSection />
      <DSASection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
      <CyberDock />
    </main>
  );
}
