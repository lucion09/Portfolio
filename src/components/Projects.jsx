import AnimatedSection from './AnimatedSection';
import AnimatedText from './AnimatedText';
import { motion } from 'framer-motion';
import { itemVariant } from '../utils/animations';
import { ExternalLink, FolderGit2 } from 'lucide-react';

const GithubIcon = ({ size = 24, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const Projects = () => {
  const projects = [
    {
      title: 'Signalist',
      subtitle: 'Full Stack Stock Market Analysis Platform',
      date: 'March 2026 – April 2026',
      description: 'Real-time stock tracking, company insights, and interactive dashboards with personalized watchlists and secure authentication. Optimized MySQL queries for real-time price alerts and performance.',
      tech: ['JavaScript', 'PHP', 'MySQL', 'HTML5', 'CSS3'],
      liveUrl: 'https://sgnlst.vercel.app/',
      className: 'md:col-span-2'
    },
    {
      title: 'VaultX',
      subtitle: 'Secure File Management System',
      date: 'June 2026',
      description: 'File uploads, downloads, organization, and advanced search with role-based authentication and secure access control. Responsive dashboards built with Bootstrap.',
      tech: ['Java', 'JSP', 'Servlet', 'MySQL', 'Bootstrap'],
      github: '#', // placeholder
      className: 'md:col-span-1'
    }
  ];

  return (
    <AnimatedSection id="projects" className="relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedText text="Featured Projects" el="h2" className="text-3xl md:text-4xl font-bold mb-12 text-slate-900 dark:text-white" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              variants={itemVariant}
              className={`glass-card p-8 rounded-3xl group relative overflow-hidden flex flex-col justify-between hover:-translate-y-2 hover:shadow-cyan-500/10 hover:shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${project.className}`}
            >
              {/* Background Glow */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] group-hover:bg-cyan-500/20 transition-colors duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
                    <FolderGit2 size={32} />
                  </div>
                  <div className="flex gap-3">
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500 hover:text-white px-3 py-1.5 rounded-lg transition-colors" title="Live Demo">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    ) : project.github && (
                      <a href={project.github} className="text-slate-400 hover:text-cyan-400 transition-colors" title="GitHub Repository">
                        <GithubIcon size={22} />
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-cyan-400 mb-4">{project.subtitle} • {project.date}</p>
                <p className="text-slate-300 mb-8 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
                {project.tech.map(tech => (
                  <span key={tech} className="text-xs font-medium text-slate-300 bg-slate-700 px-3 py-1.5 rounded-md">
                    {tech}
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

export default Projects;
