import AnimatedSection from './AnimatedSection';
import AnimatedText from './AnimatedText';
import { motion } from 'framer-motion';
import { itemVariant } from '../utils/animations';

const About = () => {
  return (
    <AnimatedSection id="about" className="relative z-10 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col justify-center">
            <AnimatedText text="About Me" el="h2" className="text-3xl md:text-4xl font-bold mb-8 text-slate-900 dark:text-white" />
            <motion.div variants={itemVariant} className="text-slate-600 dark:text-slate-300 space-y-6 text-lg leading-relaxed">
            <p>
              I am a passionate Full Stack Developer with a strong foundation in Java and modern web technologies. 
              My journey in software development began with a curiosity for how web applications work, which led me 
              to dive deep into data structures, backend logic, and responsive frontend design.
            </p>
            <p>
              Currently pursuing my Master of Computer Application (MCA) at Lovely Professional University, I continuously strive 
              to bridge the gap between complex backend architectures and seamless user experiences.
            </p>
            <p>
              I am dedicated to writing clean, maintainable, and scalable code.
            </p>
            </motion.div>
          </div>

          <motion.div variants={itemVariant} className="relative group max-w-sm mx-auto md:max-w-none md:p-6 lg:p-8">
            {/* Offset Gradient Frame */}
            <div className="absolute inset-4 md:inset-8 bg-gradient-to-tr from-cyan-500 to-lime-500 rounded-2xl transform translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500 ease-out z-0"></div>
            
            {/* Main Image Container */}
            <div className="aspect-[4/5] rounded-2xl border-4 border-slate-50 dark:border-navy-900 overflow-hidden relative shadow-2xl z-10 bg-slate-200 dark:bg-navy-800">
              <img 
                src="/portfolio.jpeg" 
                alt="Alok Patel" 
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              
              {/* Inner gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"></div>
            </div>
            
            {/* Floating corner accents */}
            <div className="absolute top-0 left-0 md:top-2 md:left-2 w-16 h-16 border-t-4 border-l-4 border-cyan-500 z-20 transition-all duration-500 group-hover:-top-2 group-hover:-left-2"></div>
            <div className="absolute bottom-0 right-0 md:bottom-2 md:right-2 w-16 h-16 border-b-4 border-r-4 border-lime-500 z-20 transition-all duration-500 group-hover:-bottom-2 group-hover:-right-2 transform translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6"></div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;
