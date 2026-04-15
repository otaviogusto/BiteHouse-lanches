import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 md:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-surface-container-lowest via-transparent to-primary/10 opacity-50"></div>
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 border border-primary/20 text-primary font-label text-xs tracking-widest uppercase rounded-full mb-6">
            CULINÁRIA URBANA
          </span>
          <h1 className="font-headline text-4xl sm:text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8">
            A FOME NÃO ESPERA. <br />
            <span className="text-primary text-glow">A BITEHOUSE TAMBÉM NÃO.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-lg mb-10 leading-relaxed">
            Sabor artesanal brutal com entrega na velocidade da sua fome. Ingredientes selecionados e o tempero que você não encontra em nenhum outro lugar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-container hover:bg-red-600 text-white text-lg font-black px-10 py-5 rounded-xl transition-all shadow-xl shadow-red-600/20"
            >
              MATAR MINHA FOME AGORA
            </motion.button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          {/* Rotating Flavor Badge */}
          <motion.div 
            animate={{ rotate: [12, 15, 12] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -right-12 w-32 h-32 md:w-40 md:h-40 bg-secondary rounded-full flex items-center justify-center text-on-secondary font-black text-center p-4 z-20 shadow-2xl"
          >
            <span className="font-headline text-xl md:text-2xl uppercase leading-none">NOVO <br /> BRUTAL</span>
          </motion.div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-75 group-hover:scale-100 transition-transform duration-700"></div>
            <motion.img 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              alt="Massive artisanal burger" 
              className="relative z-10 w-full max-w-[400px] lg:max-w-none mx-auto h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)] rotate-2 group-hover:rotate-0 transition-transform duration-500" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy71ABwEy3Ehx2IaxRr1lXfxe3G5_cHuueVCQ0UXT9iVdqhRhPQQazzKkUddG8NcG4ClN5nW6PBg8pluJH3q8yIRACpT4AxR2engdmrSKnlFCpH6uG8vqUQU7DHxG8NYqyv4KKnFQjMK0Qi8nzQoEusexZxAsYgcyIgl9d0SzQJh1E6KSslp2Pt-v-Bjt2AYd85SD2q8MO1LYfXg-5pTunjVW9SEXgkzWubWOJ_nQ8ylBb5_yroOYd6kgOO8cP6qk1teO1gfdPF4Q"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
