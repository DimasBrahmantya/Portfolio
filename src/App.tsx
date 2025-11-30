import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import Skills  from './components/Skills';

function App() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 font-sans">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4">
        <section id="about" className="py-20">
          <Hero />
        </section>
        <section id="skills" className="py-20">
          <Skills />
        </section>
        <section id="education" className="py-20">
          <Education />
        </section>
        <section id="projects" className="py-20">
          <Projects />
        </section>
        <section id="contact" className="py-20">
          <Contact />
        </section>
      </main>
      <footer className="text-center py-6 border-t border-gray-700 text-sm text-gray-400">
        © {new Date().getFullYear()} Dimas — Built with React + TS + Tailwind
      </footer>
    </div>
  );
}

export default App;
