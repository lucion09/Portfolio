import { motion } from 'framer-motion';
import { sectionVariant } from '../utils/animations';

const AnimatedSection = ({ children, id, className = '', ...props }) => {
  return (
    <motion.section
      id={id}
      variants={sectionVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`py-16 md:py-24 ${className}`}
      {...props}
    >
      {children}
    </motion.section>
  );
};

export default AnimatedSection;
