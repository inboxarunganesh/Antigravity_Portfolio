import { AboutSection } from '../components/AboutSection'
import { ContactSection } from '../components/ContactSection'
import { ExperienceSection } from '../components/ExperienceSection'
import { Hero } from '../components/Hero'
import { PageMeta } from '../components/PageMeta'
import { ProjectsSection } from '../components/ProjectsSection'
import { SkillsSection } from '../components/SkillsSection'
import { ToolkitMarquee } from '../components/ToolkitMarquee'

interface HomePageProps {
  onNotify: (message: string) => void
}

export function HomePage({ onNotify }: HomePageProps) {
  return (
    <>
      <PageMeta
        title="Arun Ganesh — Software & Web Developer"
        description="Portfolio of Arun Ganesh, a Chennai-based software and frontend developer building clean, responsive web applications and websites."
      />
      <Hero />
      <AboutSection onNotify={onNotify} />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ToolkitMarquee />
      <ContactSection onNotify={onNotify} />
    </>
  )
}
