import AnimatedSection from './AnimatedSection';
import AnimatedText from './AnimatedText';
import { motion } from 'framer-motion';
import { itemVariant } from '../utils/animations';
import { Code2, Database, Layout, Server, Wrench, BrainCircuit } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      title: 'Languages',
      icon: <Code2 size={24} className="text-cyan-400" />,
      skills: ['Java', 'JavaScript', 'PHP', 'SQL', 'HTML5', 'CSS3'],
      className: 'md:col-span-2 md:row-span-1'
    },
    {
      title: 'Frameworks',
      icon: <Layout size={24} className="text-lime-400" />,
      skills: ['React.js', 'Bootstrap', 'JSP', 'Servlet', 'CodeIgniter'],
      className: 'md:col-span-1 md:row-span-2'
    },
    {
      title: 'Databases',
      icon: <Database size={24} className="text-cyan-400" />,
      skills: ['MySQL', 'MongoDB'],
      className: 'md:col-span-1 md:row-span-1'
    },
    {
      title: 'Tools & Platforms',
      icon: <Wrench size={24} className="text-lime-400" />,
      skills: ['Git', 'GitHub', 'VS Code', 'Postman'],
      className: 'md:col-span-1 md:row-span-1'
    },
    {
      title: 'Core Concepts',
      icon: <BrainCircuit size={24} className="text-cyan-400" />,
      skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'OS', 'Computer Networks', 'REST APIs', 'Auth', 'Responsive Design'],
      className: 'md:col-span-3 md:row-span-1'
    }
  ];

  return (
    <AnimatedSection id="skills" className="relative z-10 bg-slate-300/50 dark:bg-navy-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedText text="Technical Arsenal" el="h2" className="text-3xl md:text-4xl font-bold mb-12 text-slate-900 dark:text-white" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-min">
          {categories.map((category, idx) => (
            <motion.div
              key={category.title}
              variants={itemVariant}
              className={`glass-card p-6 rounded-2xl hover:-translate-y-1 hover:shadow-cyan-500/10 hover:shadow-xl hover:border-cyan-500/30 transition-all duration-300 ease-out ${category.className}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-slate-700 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 text-sm bg-slate-700 border border-slate-600 rounded-full text-slate-300 hover:bg-cyan-500/20 hover:text-cyan-300 hover:border-cyan-500/50 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Skills;
