// Default ultra-smooth transition (Apple-like)
export const smoothTransition = {
  type: "tween",
  ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier for a snappy yet buttery glide
  duration: 0.8
};

// Subtle spring transition for interactive elements
export const springTransition = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  mass: 1
};

// Section pop-in animation
export const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: smoothTransition
  }
};

export const sectionVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, type: "spring", bounce: 0.4 }
  }
};

export const wordContainerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

export const wordVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 12, stiffness: 100 }
  }
};
