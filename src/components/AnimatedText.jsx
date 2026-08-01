import { motion } from 'framer-motion';
import { wordContainerVariant, wordVariant } from '../utils/animations';

const AnimatedText = ({ text, el: Wrapper = 'p', className = '' }) => {
  const words = text.split(' ');

  return (
    <Wrapper className={className}>
      <motion.span
        variants={wordContainerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="inline-block"
      >
        {words.map((word, index) => (
          <span key={index} className="inline-block overflow-hidden mr-[0.25em]">
            <motion.span
              variants={wordVariant}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Wrapper>
  );
};

export default AnimatedText;
