import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import ClientOnly from './ClientOnly';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function MenuContent({ isOpen, onClose }: MenuProps) {
  const menuItems = ['Home', 'Projects', 'About Us', 'Contact'];
  const socialLinks = ['Instagram', 'Behance', 'Twitter'];

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 right-0 h-[55vh] bg-black z-40 flex"
    >
      {/* Logo in Menu - Same as Navbar */}
      <div className="absolute top-6 left-6 lg:top-8 lg:left-8 flex items-center space-x-2 z-10">
        <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
          <span className="text-black font-bold text-lg md:text-xl">H</span>
        </div>
        <span className="text-lg sm:text-xl md:text-2xl font-light tracking-widest text-white">HOUSEMOOD</span>
      </div>

      {/* Left Section - Images and Contact */}
      <div className="w-1/2 relative bg-black p-6 lg:p-8 flex flex-col pt-16 lg:pt-20">
        {/* Large Room Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-4 flex-1 min-h-0"
        >
          <div className="w-full h-full max-h-48 lg:max-h-64 bg-neutral-800 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900" />
          </div>
          
          {/* Small Overlapping Image */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute bottom-3 right-3 w-24 h-18 lg:w-32 lg:h-24 bg-neutral-700 rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-600 to-neutral-800" />
          </motion.div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-white space-y-0.5 text-xs lg:text-sm leading-tight"
        >
          <p>Address Line One</p>
          <p>Some additional Address</p>
          <p>App 000</p>
          <p className="pt-2 lg:pt-3">hi@housemood.com</p>
          <p>(099) 791-00-75</p>
        </motion.div>
      </div>

      {/* Right Section - Navigation and Team */}
      <div className="w-1/2 relative bg-black p-6 lg:p-8 flex flex-col">
        {/* Close Button */}
        <motion.button
          onClick={onClose}
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 right-6 lg:top-8 lg:right-8 text-white hover:text-amber-400 transition-colors z-10"
          aria-label="Close menu"
        >
          <X size={20} className="lg:w-6 lg:h-6" />
        </motion.button>

        {/* Content Container - Flex Column Layout */}
        <div className="flex-1 flex flex-col justify-center overflow-hidden pt-4 relative">
          {/* Navigation Menu - Vertical Stack */}
          <div className="flex flex-col space-y-2 lg:space-y-3 mb-4 lg:mb-6 relative">
            {/* Vertical line - aligned with first letter of menuItems, stops at Instagram */}
            <div 
              className="absolute w-px bg-white/45 h-[25vh]" 
              style={{ 
                left: '0',
                top: '5%',
                
              }} 
            />
            {menuItems.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={onClose}
                className="menu-item-link text-2xl lg:text-3xl font-semibold tracking-wider text-white overflow-hidden h-[1.2em] inline-block relative"
                style={{ paddingLeft: '0.25rem' }}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: 'easeOut' }}
              >
                <span className="menu-item-text">
                  {item}
                </span>
                <span className="menu-item-text text-amber-400">
                  {item}
                </span>
              </motion.a>
            ))}
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col space-y-1 mb-4 lg:mb-6 relative pl-8"
          >
            {socialLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs lg:text-sm text-white/60 hover:text-amber-400 transition-colors"
              >
                {link}
              </a>
            ))}
          </motion.div>

          {/* Team Photos - Aligned Right, Uniform Spacing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-row justify-end items-center gap-2 lg:gap-3 mt-4 lg:mt-6"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-12 h-12 lg:w-14 lg:h-14 bg-neutral-800 rounded-md overflow-hidden flex-shrink-0"
              >
                <div className="w-full h-full bg-gradient-to-br from-neutral-700 to-neutral-900" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Menu(props: MenuProps) {
  return (
    <ClientOnly>
      <MenuContent {...props} />
    </ClientOnly>
  );
}
