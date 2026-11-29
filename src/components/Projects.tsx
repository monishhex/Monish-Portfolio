import { motion } from 'framer-motion';

import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { AnimatedButton } from './AnimatedButton';
const Grohubz = '/images/grohubz.png';
const MERN = '/images/mernEngineers.png';

// const projectsData = [
// ];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export const Projects = () => {
  return (
    <section id="projects" className="w-full mx-auto text-white">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[clamp(2.2rem,8vw,60px)] font-bold mb-6 md:mb-16 text-white leading-tight text-center md:text-left uppercase"
      >
        Professional <span className="text-primary block md:inline">Projects</span>
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1100px] mx-auto"
      >
        
      </motion.div>
    </section>
  );
};