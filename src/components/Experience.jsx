import AnimatedSection from './AnimatedSection';
import AnimatedText from './AnimatedText';
import { motion } from 'framer-motion';
import { itemVariant } from '../utils/animations';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <AnimatedSection id="experience" className="relative z-10 bg-slate-300/50 dark:bg-navy-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedText text="Experience" el="h2" className="text-3xl md:text-4xl font-bold mb-12 text-slate-900 dark:text-white" />
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="relative border-l-2 border-slate-300 dark:border-white/10 ml-4 md:ml-0 md:border-none md:flex flex-col gap-12"
        >
          
          <motion.div variants={itemVariant} className="relative pl-8 md:pl-0 md:grid grid-cols-12 items-center gap-8">
            {/* Timeline dot for mobile */}
            <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-cyan-500 md:hidden"></div>
            
            {/* Desktop Timeline indicator */}
            <div className="hidden md:flex col-span-2 justify-end relative">
              <span className="text-cyan-400 font-bold whitespace-nowrap pr-8">March 2024</span>
              <div className="absolute right-[-24px] top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-slate-300 dark:bg-navy-800 border-4 border-navy-900 flex items-center justify-center z-10">
                 <Briefcase size={20} className="text-cyan-400" />
              </div>
            </div>

            {/* Mobile Date */}
            <div className="md:hidden text-cyan-400 font-bold mb-2">March 2024</div>

            {/* Content Card */}
            <div className="glass-card p-6 md:p-8 rounded-2xl md:col-span-10 ml-0 md:ml-8 relative">
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute left-[-32px] top-1/2 -translate-y-1/2 w-8 h-[2px] bg-slate-300 dark:bg-white/10"></div>
              
              <h3 className="text-xl md:text-2xl font-bold text-white mb-1">Full Stack Developer Intern</h3>
              <h4 className="text-lg text-slate-300 mb-6">Unizztech</h4>
              
              <ul className="space-y-3 text-slate-300 list-disc list-inside marker:text-cyan-500">
                <li>Developed 5+ responsive web pages using React.js and Bootstrap, ensuring seamless performance across desktop and mobile.</li>
                <li>Built 8+ backend modules using PHP (CodeIgniter) and MySQL for secure data management.</li>
                <li>Designed and tested 10+ RESTful API endpoints supporting authentication and CRUD operations.</li>
                <li>Resolved 20+ application issues by optimizing SQL queries, improving stability and performance.</li>
              </ul>
              
              <div className="flex flex-wrap gap-2 mt-6">
                {['React.js', 'PHP', 'CodeIgniter', 'MySQL', 'Bootstrap', 'REST APIs'].map(tech => (
                  <span key={tech} className="text-xs font-medium text-slate-300 bg-slate-700 px-3 py-1.5 rounded-full border border-slate-600">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default Experience;
