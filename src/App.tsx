import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Header } from './components/Header';
import { Card } from './components/Card';
import { HomeSection } from './components/HomeSection';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { SkillsAndTools } from './components/SkillsAndTools';
import { Contact } from './components/Contact';
import AboutPage from './pages/about';
import ContactPage from './pages/contact';
import EducationPage from './pages/education';
import ExperiencePage from './pages/experience';
import ProjectsPage from './pages/projects';
import ResumePage from './pages/resume';
import SkillsPage from './pages/skills';

const Home = () => (
  <>
    <Helmet>
      <title>Monish - Full Stack Developer Portfolio</title>
      <meta name="description" content="Welcome to the portfolio of Monish, Full Stack Web Developer." />
    </Helmet>
    <HomeSection />
    <div className="space-y-16 md:space-y-24 pt-8 md:pt-12">
      <Projects /><Experience /><Education /><SkillsAndTools />
      <Contact />
    </div>
  </>
);

export default function App() {
  return (
    <div className="bg-dark text-white font-poppins antialiased min-h-screen">
      <Header />
      <div className="flex max-w-[1400px] mx-auto min-h-screen">
        <aside className="hidden lg:block fixed w-[380px] h-screen overflow-hidden">
          <div className="flex items-center justify-center h-full"><Card /></div>
        </aside>
        <div className="flex-1 lg:ml-[380px] w-full">
          <main className="px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/education" element={<EducationPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}
