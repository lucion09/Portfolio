import { motion } from 'framer-motion';
import { MapPin, Code2, Database, Layout, FileText } from 'lucide-react';
import AnimatedText from './AnimatedText';
import { itemVariant } from '../utils/animations';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-lime-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.2 }}
          className="flex flex-col gap-6"
        >
          <motion.div variants={itemVariant} className="flex items-center gap-2 text-cyan-400 font-medium tracking-wide">
            <MapPin size={18} />
            <span>Maihar, Madhya Pradesh, India</span>
          </motion.div>

          <div>
            <motion.h2 variants={itemVariant} className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-2">
              Hi, I'm
            </motion.h2>
            <AnimatedText 
              text="Alok Patel" 
              el="h1" 
              className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight" 
            />
            <AnimatedText 
              text="Java Full Stack Developer." 
              el="h2" 
              className="text-4xl md:text-6xl font-bold mt-2 text-slate-700 dark:text-slate-300" 
            />
          </div>

          <motion.p variants={itemVariant} className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed mt-4">
            Building secure, scalable full-stack applications with Java, React, and PHP. 
            Passionate about turning complex problems into elegant, efficient, and user-friendly web solutions.
          </motion.p>

          <motion.div variants={itemVariant} className="flex flex-wrap gap-4 mt-6">
            <a href="#projects" className="bg-cyan-500 text-white dark:text-navy-900 px-8 py-3 rounded-full font-bold hover:bg-cyan-400 transition-colors">
              View Work
            </a>
            <a href="#contact" className="border border-cyan-500/30 text-cyan-500 dark:text-cyan-400 px-8 py-3 rounded-full font-bold hover:bg-cyan-500/10 transition-colors">
              Contact Me
            </a>
            <a href="/Resume 1.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-slate-300 dark:border-white/10 text-slate-700 dark:text-slate-300 px-8 py-3 rounded-full font-bold hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
              <FileText size={18} /> Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column - Avatar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring", stiffness: 50 }}
          className="hidden md:flex justify-center relative"
        >
          {/* Main Avatar Container */}
          <div className="relative w-80 h-80 xl:w-96 xl:h-96">
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="w-full h-full rounded-full p-2 bg-gradient-to-tr from-cyan-500 to-lime-500 shadow-2xl relative z-10"
            >
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-50 dark:border-navy-900 bg-slate-200 dark:bg-navy-800 flex items-center justify-center relative">
                
                {/* Outer spinning dashed ring */}
                <motion.div
                  style={{ willChange: "transform" }}
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                  className="absolute inset-4 border-4 border-dashed border-cyan-400/40 rounded-full"
                />
                
                {/* Inner spinning solid ring */}
                <motion.div
                  style={{ willChange: "transform" }}
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                  className="absolute inset-8 border-4 border-transparent border-t-lime-400 border-l-lime-400 rounded-full opacity-50"
                />
                
                {/* Pulsing Core */}
                <motion.div
                  style={{ willChange: "transform" }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="w-32 h-32 md:w-44 md:h-44 bg-gradient-to-tr from-cyan-500 to-lime-500 rounded-full flex items-center justify-center shadow-lg relative z-10 p-1"
                >
                  <img src="/logo.png" alt="Developer Robot" className="w-full h-full rounded-full object-cover" />
                </motion.div>
                
                {/* Core Glow */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute w-32 h-32 md:w-40 md:h-40 bg-gradient-to-tr from-cyan-500 to-lime-500 rounded-full z-0 blur-2xl"
                />
              </div>
            </motion.div>

            {/* Orbiting / Floating Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -top-6 -left-6 bg-white dark:bg-navy-800 p-4 rounded-2xl shadow-xl border border-slate-200 dark:border-white/10 z-20"
            >
              <Code2 className="text-cyan-500" size={28} />
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/2 -right-8 bg-white dark:bg-navy-800 p-4 rounded-2xl shadow-xl border border-slate-200 dark:border-white/10 z-20"
            >
              <Database className="text-lime-500" size={28} />
            </motion.div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-4 left-1/4 bg-white dark:bg-navy-800 p-4 rounded-2xl shadow-xl border border-slate-200 dark:border-white/10 z-20"
            >
              <Layout className="text-cyan-400" size={28} />
            </motion.div>

            {/* Backdrop glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/30 to-lime-500/30 blur-3xl -z-10 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
