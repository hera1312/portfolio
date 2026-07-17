import React from "react";

function Pure() {
    const pureData = [
        {
            id: 1,
            image: '/fonts/images/legacy.png'
        },    
    ];

    const pureCards = [
        {
            id: 2,
            title: "HERA LAYOUT",
            description: "Blogger HTML çalışmasıyla temel HTML ve CSS kullanımı.",
            image: '/fonts/images/html1.png',              
        },
        {
            id: 3,
            title: "CSS DENEMESİ",
            description: "Mobil uyumlu içerik bloklarıyla estetik HTML/CSS sunumu.",
            image: '/fonts/images/html2.png',
        },
    ];

    return (
        <section className="w-full py-24 px-8 md:px-16 bg-transparent flex flex-col items-center">
            <div className="max-w-5xl w-full flex flex-col items-center space-y-24">

                
                <div className="bg-[rgba(16,185,129,0.15)] border border-emerald-500/30 px-10 py-3 rounded-xl shadow-lg backdrop-blur-md">
                    <h4 className="text-xl md:text-3xl font-bold font-helvetica tracking-widest text-emerald-400 uppercase text-center">
                        Sadece HTML & CSS
                    </h4>
                </div>

                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch w-full">
                    <div className="md:col-span-3 flex flex-col justify-between bg-slate-900/40 p-8 md:p-10 rounded-2xl border border-slate-800/60 backdrop-blur-md w-full">
                        <div className="space-y-5">
                            <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                                Hera the Outlaw projesi için HTML ve CSS ile pratik yapmak
                                adına Blogger'da HTML görünümü üzerinden tasarım gücümü 
                                internetin en eski dilleriyle oluşturabildim. Hedefim,
                                görsel hikaye anlatıcılığımı bileme ve aynı zamanda proje 
                                için ne kadar yaratıcı düşünüp projeme entegre edebilme kapasitemi
                                ölçmekti. Aynı zamanda elimde hiçbir imkan olmadan -yani tasarım
                                için React, Tailwind CSS gibi dilleri bilmeden- en temel HTML ve
                                CSS bilgimle neyi nasıl yapabildiğimi görmekti. 
                            </p>
                        </div>
                    </div>
                    
                    <div className="md:col-span-2 flex flex-col w-full">
                        <div className="relative w-full h-full min-h-75 group">
                            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl">
                                <img
                                    src={pureData[0].image}
                                    alt="Legacy Design"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>
                </div> 

                
                <div className="w-full space-y-8 pt-12 flex flex-col items-center">
                    <div className="w-full text-center">
                        <h3 className="text-lg font-bold font-helvetica tracking-wider text-slate-400 uppercase">
                            Galeri & Süreç Önizlemeleri
                        </h3>
                    </div>
                </div>

                
                <div className="flex flex-wrap justify-center gap-8 w-full">
                    {pureCards.map((card) => (
                        <div key={card.id} className="flex flex-col items-center space-y-4 w-full sm:w-85 md:w-95 group">
                            
                            
                            <div className="relative w-full aspect-3/4 rounded-2xl overflow-hidden shadow-xl border border-slate-800/80 backdrop-blur-md bg-slate-900/20">
                                <img 
                                    src={card.image}
                                    alt={card.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-slate-950/30 transition-colors duration-300" />
                            </div>

                            
                            <div className="flex flex-col items-center text-center space-y-2 w-full px-2">
                                <span className="text-base font-bold font-helvetica text-slate-200">
                                    {card.title}
                                </span>
                                <span className="text-xs md:text-sm font-light leading-relaxed text-slate-400">
                                    {card.description}
                                </span>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Pure;