import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {

  return (
    <footer className="bg-light-card dark:bg-dark-card border-t border-light-border dark:border-dark-border py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-2 text-light-secondary dark:text-dark-secondary">
            <span>Designed with</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            </motion.span>
            <span>by Swetha Jalluri</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

