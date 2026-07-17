import React from 'react';

function Section() {
    const cards = [
        {
         id:1,
         title:"BG-24",
         description:"Background-24. Özgeçmişim.",
         targetId:"#about",
         image: "/fonts/images/card1.png",
        },
         {
         id:2,
         title:"IV. Element: Tahta",
         description:"Konsept hikayeleri oluşturarak algoritmalara sahip olma özelliği. Evet, tahta.",
         targetId:"#hera",
         image:"/fonts/images/card2.png",
        },
         {
         id:3,
         title:"élégance",
         description:"Konsept hikayesini kodlara işlediğim örnek e-ticaret vitrini.",
         targetId:"#eticaret",
         image:"/fonts/images/card3.png",
        },
    ];
    return (
    <section className="w-full py-24 px-6 bg-transparent flex flex-col items-center">
      <div className="max-w-6xl w-full">
        
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-helvetica tracking-tight text-white">
            ODİSE.
          </h2>
          <p className="mt-5">Full-Stack vizyonunda gelişen uzun soluklu tasarım yolculuğu.</p>        
          <div className="w-20 h-1 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <a 
              key={card.id} 
              href={card.targetId} 
              className="relative w-full aspect-3/4 rounded-xl overflow-hidden shadow-xl border border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500/50 group block"
            >
              
              
              <img 
                src={card.image} 
                alt={card.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

             
              <div className="absolute inset-0 bg-black/50 transition-colors duration-300 group-hover:bg-black/70"></div>

              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10 space-y-3">
                
                
                <h3 className="text-2xl md:text-3xl font-bold font-helvetica text-white group-hover:text-emerald-400 transition-colors tracking-wide drop-shadow-md">
                  {card.title}
                </h3>
                
                
                <p className="text-slate-300 text-sm md:text-base font-light max-w-xs leading-relaxed opacity-90 group-hover:text-white transition-colors">
                  {card.description}
                </p>

              </div>

            </a>
          ))}
        </div>

      </div>
    </section>
    )
}

export default Section;