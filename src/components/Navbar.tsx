import { Menu, X } from 'lucide-react';
import ClientOnly from './ClientOnly';

interface NavbarProps {
  scrolled: boolean;
  menuOpen: boolean;
  onMenuToggle: () => void;
}

function NavbarContent({ menuOpen, onMenuToggle }: NavbarProps) {
  const navItems = ['PROJETS', 'SERVICES', 'À PROPOS', 'CONTACT'];

  return (
    <nav
      className={`absolute top-0 left-0 right-0 z-50 w-full bg-transparent transition-all duration-700 py-4 md:py-6 ${
        menuOpen ? 'hidden' : ''
      }`}
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div
          className="flex items-center space-x-2 cursor-pointer hover:scale-105 transition-transform duration-300"
        >
          <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-lg md:text-xl">H</span>
          </div>
          <span className="text-lg font-semibold  sm:text-xl md:text-2xl tracking-widest">HOUSEMOOD</span>
        </div>

        <div className="hidden md:flex  items-center space-x-8 lg:space-x-12 text-xs md:text-sm tracking-wider">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-semibold hover:text-amber-400 transition-colors duration-300 hover:-translate-y-0.5"
            >
              {item}
            </a>
          ))}
        </div>

        <button
          onClick={onMenuToggle}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-amber-400 flex items-center justify-center hover:bg-amber-500 hover:scale-110 active:scale-95 transition-all duration-300"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="text-black w-5 h-5 md:w-6 md:h-6" /> : <Menu className="text-black w-5 h-5 md:w-6 md:h-6" />}
        </button>
      </div>
    </nav>
  );
}

export default function Navbar(props: NavbarProps) {
  return (
    <ClientOnly>
      <NavbarContent {...props} />
    </ClientOnly>
  );
}

