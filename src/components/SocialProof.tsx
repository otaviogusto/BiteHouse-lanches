import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function SocialProof() {
  const items = [
    "Mais de 5000 lanches entregues",
    "4.9 estrelas no Google",
    "O melhor do bairro",
    "Sabor Brutal Garantido",
    "Ingredientes Premium",
  ];

  return (
    <section className="bg-primary py-4 overflow-hidden whitespace-nowrap border-y border-black/10 mt-20">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex space-x-12 items-center"
      >
        {[...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center space-x-4">
            <span className="text-[#E63946] font-black text-xl uppercase italic font-headline">
              {item}
            </span>
            <Star className="text-[#E63946] w-6 h-6 fill-current" />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
