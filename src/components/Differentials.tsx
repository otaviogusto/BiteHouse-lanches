import { motion } from 'motion/react';
import { Zap, Leaf, Heart } from 'lucide-react';
import { DIFFERENTIALS } from '../constants';

const ICON_MAP: Record<string, any> = {
  Zap,
  Leaf,
  Heart,
};

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DIFFERENTIALS.map((diff, index) => {
          const Icon = ICON_MAP[diff.icon];
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-surface-container p-10 rounded-[2.5rem] flex flex-col items-center text-center border-b-4 ${
                diff.color === 'primary' ? 'border-primary' : 'border-secondary'
              }`}
            >
              <div className={`${diff.color === 'primary' ? 'text-primary' : 'text-secondary'} mb-6`}>
                <Icon size={48} />
              </div>
              <h4 className="font-headline text-2xl font-bold uppercase mb-4">{diff.title}</h4>
              <p className="text-on-surface-variant leading-relaxed">
                {diff.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
