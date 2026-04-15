import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full backdrop-blur-xl border-b border-white/10 z-50 bg-neutral-950/70 shadow-2xl shadow-black/50">
      <nav className="flex justify-between items-center w-full px-6 py-4 max-w-screen-2xl mx-auto">
        <div className="text-xl md:text-2xl font-black italic tracking-tighter text-red-600">
          BITEHOUSE
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a className="text-neutral-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest" href="#menu">Menu</a>
          <a className="text-neutral-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest" href="#diferenciais">Diferenciais</a>
          <a className="text-neutral-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest" href="#localizacao">Endereço</a>
        </div>
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary-container hover:bg-red-600 text-white px-3 py-2 md:px-6 md:py-3 rounded-xl font-bold transition-all flex items-center gap-2 text-[10px] md:text-sm whitespace-nowrap"
          href="#"
        >
          <span className="hidden sm:inline">Peça pelo WhatsApp</span>
          <span className="inline sm:hidden">Pedir</span>
          <Send className="w-3 h-3 md:w-4 md:h-4" />
        </motion.a>
      </nav>
    </header>
  );
}
