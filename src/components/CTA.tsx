import { motion } from 'motion/react';
import { Rocket } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="absolute inset-0 opacity-40 mix-blend-overlay">
        <img 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPt1O3Nm0N8hEix0Uqtnu5Dgs5Het200MrhpYfl0TL_EHSuAZIPzWKetAP4CEOds1_WRw1APZ7PL5DjUJN5TiNZrzyUbbKTihD0WtaIxdRtLWUCScF-9TqepFsOkwuhZowRaa-BRiW9D88LAC4eFkW9JgUfVso3jbinz0n7vK41Ni4i7OMyEhyq0Ezw25IfLDA60MCm4B_fPHeDTCk2hAXCbMB05Dj6wOcfsCeB6MMPP94w3eNe-Ny9E3Ldo-6OkrdmfYeUB7MLDQ" 
          alt="Night street food stall"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="font-headline text-6xl md:text-8xl font-black uppercase mb-8 leading-[0.9]"
        >
          Tá com fome? <br />
          <span className="text-primary italic">PEDE NA BITEHOUSE AGORA.</span>
        </motion.h2>
        <p className="text-2xl font-bold text-secondary uppercase mb-12">
          ABERTO ATÉ TARDE. SUA MADRUGADA NUNCA MAIS SERÁ A MESMA.
        </p>
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary-container text-white px-12 py-6 rounded-full font-black text-2xl shadow-2xl shadow-red-600/40 flex items-center gap-4 mx-auto"
        >
          CHAMAR NO WHATSAPP
          <Rocket className="w-8 h-8" />
        </motion.button>
      </div>
    </section>
  );
}
