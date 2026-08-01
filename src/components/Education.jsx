import AnimatedSection from './AnimatedSection';
import AnimatedText from './AnimatedText';
import { motion } from 'framer-motion';
import { itemVariant } from '../utils/animations';
import { GraduationCap, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Master of Computer Application (MCA)',
      school: 'Lovely Professional University',
      date: 'Sept 2023 – July 2025',
      score: 'Pursuing'
    },
    {
      degree: 'Intermediate',
      school: 'Gyan Vihar Vidyapeeth School, Maihar, Madhya Pradesh',
      date: 'April 2021 – March 2022',
      score: 'Percentage: 65%'
    },
    {
      degree: 'Matriculation',
      school: 'Gyan Vihar Vidyapeeth School, Maihar, Madhya Pradesh',
      date: 'April 2019 – March 2020',
      score: 'Percentage: 58.4%'
    }
  ];

  const certifications = [
    { name: 'JavaScript Certification', issuer: 'Cisco', year: '2026' },
    { name: 'Java Programming Certification', issuer: 'Knowledge Gate', year: '2026' }
  ];

  return (
    <AnimatedSection id="education" className="relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        
        {/* Education Column */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <GraduationCap size={32} className="text-lime-400" />
            <AnimatedText text="Education" el="h2" className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white" />
          </div>
          
          <div className="space-y-8">
            {education.map((edu, idx) => (
              <motion.div key={idx} variants={itemVariant} className="glass-card p-6 rounded-2xl border-l-4 border-l-lime-400">
                <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                <p className="text-slate-300 mt-1">{edu.school}</p>
                <div className="flex justify-between items-center mt-4 text-sm">
                  <span className="text-lime-400/80">{edu.date}</span>
                  <span className="bg-slate-700 border border-slate-600 px-3 py-1 rounded-full text-slate-300 font-medium">{edu.score}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Column */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <Award size={32} className="text-cyan-400" />
            <AnimatedText text="Certifications" el="h2" className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white" />
          </div>

          <div className="space-y-6">
            {certifications.map((cert, idx) => (
              <motion.div key={idx} variants={itemVariant} className="flex items-center justify-between glass-card p-6 rounded-2xl group hover:bg-cyan-500/5 transition-colors">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{cert.name}</h3>
                  <p className="text-slate-300 mt-1">{cert.issuer}</p>
                </div>
                <div className="text-xl font-black text-slate-600 group-hover:text-cyan-500/20 transition-colors">
                  {cert.year}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </AnimatedSection>
  );
};

export default Education;
