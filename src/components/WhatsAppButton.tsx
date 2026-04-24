import { motion } from 'framer-motion';

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/8801718624234?text=Hello%2C%20I%27d%20like%20to%20book%20a%20room%20at%20The%20Ambassador%20Hotel%20Dhanmondi%2C%20Dhaka"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.9 15.9 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.335 22.594c-.39 1.1-1.932 2.014-3.164 2.28-.844.18-1.946.324-5.66-1.216-4.752-1.97-7.81-6.79-8.046-7.104-.228-.314-1.904-2.536-1.904-4.836s1.204-3.43 1.632-3.9c.39-.428 1.026-.642 1.636-.642.198 0 .376.01.536.018.468.02.702.048 1.012.786.386.924 1.326 3.224 1.44 3.458.116.234.232.55.074.864-.15.322-.282.466-.516.734-.234.268-.456.472-.69.762-.214.254-.454.526-.194.994.26.46 1.156 1.904 2.482 3.084 1.706 1.518 3.144 1.99 3.592 2.21.348.172.764.134 1.034-.156.34-.37.76-.982 1.188-1.586.304-.432.688-.486 1.074-.33.39.15 2.478 1.168 2.902 1.38.426.214.71.32.814.498.104.18.104 1.03-.286 2.13z" />
      </svg>
    </motion.a>
  );
};

export default WhatsAppButton;
