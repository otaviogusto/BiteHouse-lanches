export default function Footer() {
  return (
    <footer className="bg-neutral-900 w-full border-t border-white/5 pt-12 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-8 max-w-7xl mx-auto">
        <div className="space-y-6">
          <div className="text-xl font-black text-white uppercase tracking-tighter">BITEHOUSE</div>
          <p className="text-neutral-500 text-xs uppercase tracking-widest leading-relaxed">
            culinária urbana. O sabor que as ruas pedem.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-red-500 font-bold uppercase text-xs tracking-widest">Aberto</h4>
          <p className="text-neutral-400 text-sm">Seg - Sex: 18:00 às 02:00</p>
          <p className="text-neutral-400 text-sm">Sáb - Dom: 18:00 às 04:00</p>
        </div>

        <div id="localizacao" className="space-y-4">
          <h4 className="text-red-500 font-bold uppercase text-xs tracking-widest">Endereço</h4>
          <p className="text-neutral-400 text-sm">Rua das Brutos, 999 - Centro</p>
          <a className="text-yellow-500 text-sm font-bold hover:translate-x-1 inline-block transition-transform" href="#">
            Ver no Google Maps
          </a>
        </div>

        <div className="space-y-4">
          <h4 className="text-red-500 font-bold uppercase text-xs tracking-widest">Social</h4>
          <div className="flex gap-4">
            <a className="text-neutral-500 hover:text-red-500 transition-colors uppercase text-xs font-bold tracking-widest" href="#">Instagram</a>
            <a className="text-neutral-500 hover:text-red-500 transition-colors uppercase text-xs font-bold tracking-widest" href="#">TikTok</a>
          </div>
        </div>
      </div>

      <div className="mt-16 text-center border-t border-white/5 pt-8">
        <p className="text-neutral-500 text-[10px] uppercase tracking-[0.3em]">
          © 2026 BITEHOUSE - CULINÁRIA URBANA
        </p>
        <p className="text-neutral-600 text-[9px] uppercase tracking-[0.2em] mt-4">
          Desenvolvido por <a href="https://otaviogusto.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-red-500 transition-colors font-bold">Otávio Gusto</a>
        </p>
      </div>
    </footer>
  );
}
