import React from "react";

function CV() {
  const cvData = [
    {
      id: 1,
      image: '/fonts/images/cv.jpeg', 
    },
    {
      id: 2,
      title: "Görsel Hikaye Anlatıcılığı",
      image: '/fonts/images/proje1.jpeg'
    },
    {
      id: 3,
      title: "Sinematik Tasarımlar",
      image: '/fonts/images/proje2.jpeg'
    },
  ];

  const projectCards = cvData.filter((c) => c.id !== 1);

  return (
    <section id="about" className="w-full py-24 px-8 md:px-16 bg-transparent flex flex-col items-center">
      <div className="max-w-5xl w-full flex flex-col items-center space-y-24">
        
        
        <div className="bg-[rgba(16,185,129,0.15)] border border-emerald-500/30 px-10 py-3 rounded-xl shadow-lg backdrop-blur-md">
          <h2 className="text-xl md:text-3xl font-bold font-helvetica tracking-widest text-white uppercase text-center">
            BG-24 || Özgeçmiş & Projeler Yolculuğu
          </h2>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch w-full">
          
          
          <div className="md:col-span-3 flex flex-col justify-between bg-slate-900/40 p-8 md:p-10 rounded-2xl border border-slate-800/60 backdrop-blur-md w-full">
            <div className="space-y-5">
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                Tasarım alanına olan tutkum; çocukluğumdan beri yazmaya, anlatmaya ve hayal kurmaya olan tutkumla şekillendi. 
                Tasarıma olan ilgim, henüz 12 yaşındayken fikirlerimi görsel dünyalara dönüştürme arzusuyla başladı. 
                Sosyal medyada karakter analizleri üzerinden görsel hikaye anlatıcılığı yaparken, işin matematiğini öğrenmek 
                adına Adobe Photoshop ile tanışıp çizgi roman çevirileri yürüttüm.
              </p>
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                İngiliz Dili ve Edebiyatı eğitimim boyunca edebi teorileri kendi makalelerim ve görsel anlatılarımla 
                birleştirdim. Mezuniyetimi; Kendrick Lamar'ın SuperBowl performansındaki 'Uncle Sam' imajını, 
                Joseph Conrad'ın Karanlığın Yüreği ve Francis Ford Coppola'nın Kıyamet şaheserlerindeki Kurtz 
                karakterleriyle kıyaslayan sinematik bir analizle taçlandırdım.
              </p>
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                Bugün, edebiyattan aldığım bu güçlü anlatı vizyonunu modern web teknolojileriyle 
                (UI & Front-End) birleştirerek dijital dünyada yaşayan hikayeler inşa ediyorum. Nasıl ki hikayeleri 
                güzelleştiren şey kullanılan metotlarsa, benim görsel anlatıcılığım da modern teknolojilerle derinleşerek 
                Full-Stack Developer vizyonuna uzanıyor.
              </p>
            </div>
          </div>

          
          <div className="md:col-span-2 flex flex-col w-full">
            <div className="relative w-full h-full min-h-400px group mb-4">
              
              
              <div className="absolute inset-0 bg-emerald-500/10 rounded-2xl transform translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"></div>
              
              
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl">
                <img 
                  src={cvData[0].image} 
                  alt="Profil Fotoğrafı" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            
            <p className="text-xs font-light tracking-widest text-slate-400 font-helvetica uppercase text-center md:text-right w-full pr-1">
              Merve | Front-End Developer & UI Design
            </p>
          </div>

        </div>

        
        <div className="w-full space-y-8 pt-12 flex flex-col items-center">
          <div className="w-full text-center">
            <h3 className="text-lg font-bold font-helvetica tracking-wider text-slate-400 uppercase">
              Galeri & Süreç Ön İzlemeleri
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 w-full max-w-4xl justify-center">
            {projectCards.map((card) => (
              <div key={card.id} className="flex flex-col items-center space-y-4 w-full">
                <div className="relative w-full aspect-3/4 rounded-2xl overflow-hidden shadow-xl border border-slate-800/80 backdrop-blur-md bg-slate-900/20 group">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-slate-950/30 transition-colors duration-300"></div>
                </div>

                <a 
                  href="https://instagram.com/sadieshera" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs md:text-sm font-light tracking-wide text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-1 group/link"
                >
                  <span>{card.title} — Instagram'da Gör</span>
                  <span className="transform transition-transform duration-300 group-hover/link:translate-x-0.5">↗</span>
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default CV;