import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import ProjectCard from '@/components/ProjectCard';
import Skills from '@/components/Skills';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import { portfolioData } from './data/portfolio';

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />

      <Hero data={portfolioData.personalInfo} />

      <Section
        id="projects"
        title="Featured Projects"
        subtitle="A collection of projects that showcase my passion for design and development."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Section>

      <Section
        id="skills"
        title="Skills & Expertise"
        subtitle="Technologies and tools I use to bring ideas to life."
        className="bg-white/5" // Slight separation
      >
        <Skills skills={portfolioData.skills} />
      </Section>

      <Section
        id="experience"
        title="Experience"
        subtitle="My professional journey."
      >
        <div className="max-w-3xl mx-auto space-y-8">
          {portfolioData.experience.map((exp, index) => (
            <div key={exp.id} className="relative pl-8 md:pl-0">
              {/* Timeline line - simplified for now */}
              <div className="md:grid md:grid-cols-12 gap-6 items-start">
                <div className="hidden md:block col-span-3 text-right text-gray-500 pt-1">
                  {exp.duration}
                </div>
                <div className="col-span-1 flex justify-center h-full">
                  {/* Vertical line logic would go here, keeping it simple for now */}
                  <div className="h-full w-px bg-white/10 absolute md:static top-0 left-3" />
                  <div className="w-3 h-3 rounded-full bg-indigo-500 absolute md:static top-2 left-[0.4rem] shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                </div>
                <div className="col-span-8 bg-white/5 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-colors">
                  <div className="md:hidden text-sm text-gray-500 mb-1">{exp.duration}</div>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <div className="text-indigo-400 mb-4 font-medium">{exp.company}</div>
                  <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="contact"
        title="Hire me for Freelance available between 06:30 AM IST to 10 PM IST Every Day"
        subtitle="I'm available for freelance work and can help you bring your ideas to life."
      >
        <ContactForm />
      </Section>

      <Footer />
    </main>
  );
}
