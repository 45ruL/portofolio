import { AuroraBackground } from "@/components/atoms/aurora-background";
import { ScrollProgress } from "@/components/molecules/scroll-progress";
import { Navbar } from "@/components/organisms/navbar";
import { Hero } from "@/components/organisms/hero";
import { About } from "@/components/organisms/about";
import { ExperienceTimeline } from "@/components/organisms/experience-timeline";
import { FeaturedProjects } from "@/components/organisms/featured-projects";
import { TechStack } from "@/components/organisms/tech-stack";
import { EngineeringPrinciples } from "@/components/organisms/engineering-principles";
import { CareerJourney } from "@/components/organisms/career-journey";
import { Contact } from "@/components/organisms/contact";
import { Footer } from "@/components/organisms/footer";

export default function Home() {
  return (
    <>
      <AuroraBackground />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceTimeline />
        <FeaturedProjects />
        <TechStack />
        <EngineeringPrinciples />
        <CareerJourney />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
