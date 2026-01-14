import Navbar from "../components/Navbar";
import HeroSection from "../components/Sections/HeroSection";
import SkillsSection from "../components/Sections/SkillsSection";
import ProjectsSection from "../components/Sections/ProjectsSection";
import AboutSection from "../components/Sections/AboutSection";
import ContactSection from "../components/Sections/ContactSection";
import Footer from "../components/Sections/Footer";
import HighlightsSection from "../components/Sections/HighlightsSection";

const Portfolio = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <HighlightsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Portfolio;
