import { motion } from 'motion/react';
import { MENU_ITEMS } from '../constants';

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-surface-container-low">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter">
              Os Irresistíveis
            </h2>
            <p className="text-primary font-label tracking-[0.2em] mt-4 uppercase">
              SELECIONADOS A DEDO PARA VOCÊ
            </p>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-surface-container-highest rounded-[2.5rem] overflow-hidden transition-all hover:-translate-y-2"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  src={item.image} 
                  alt={item.name}
                  referrerPolicy="no-referrer"
                />
                {item.badge && (
                  <div className="absolute top-4 right-4 bg-secondary text-on-secondary px-3 py-1 text-xs font-black rounded-full uppercase">
                    {item.badge}
                  </div>
                )}
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-headline text-2xl font-bold uppercase">{item.name}</h3>
                  <span className="bg-secondary text-on-secondary px-3 py-1 text-sm font-black rounded-full">
                    R$ {item.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">
                  {item.description}
                </p>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full border border-outline-variant hover:bg-primary-container hover:text-white transition-all py-3 rounded-full font-bold uppercase tracking-wider"
                >
                  Adicionar
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
