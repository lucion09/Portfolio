import { motion, useScroll, useSpring } from 'framer-motion';
import { ReactLenis } from '@studio-freight/react-lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothWheel: true }}>
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50 dark:from-navy-900 dark:via-navy-900 dark:to-navy-900 dark:bg-navy-900 min-h-screen font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden relative transition-colors duration-300">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-lime-500 origin-left z-[100]"
        style={{ scaleX }}
      />
      
      {/* Global Background Decorations */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[600px] h-[600px] bg-lime-500/5 rounded-full blur-[150px]" />
      </div>

      <Navbar />
      
      <main className="flex flex-col gap-8 md:gap-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-200 dark:border-white/5 relative z-10 transition-colors duration-300">
        <p>© {new Date().getFullYear()} Alok Patel. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
    </ReactLenis>
  );
}

export default App;
