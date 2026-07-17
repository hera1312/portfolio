import React from "react";

function Hera() {
  const heraData = [
    {
      id: 1,
      image: '/fonts/images/proje3.jpeg', // Ana sağ taraftaki görseliniz
    },
    {
      id: 2,
      title: "Algoritma Analizi",
      image: '/fonts/images/stat1.jpeg'
    },
    {
      id: 3,
      title: "Etkileşim Metrikleri",
      image: '/fonts/images/stat2.jpeg'
    },
  ];

  const projectCards = heraData.filter((c) => c.id !== 1);

  return (
    <section id="hera" className="w-full py-24 px-8 md:px-16 bg-transparent flex flex-col items-center">
      <div className="max-w-5xl w-full flex flex-col items-center space-y-24">
        
        {/* ─── ÜST ALAN: BAŞLIK ─── */}
        <div className="bg-[rgba(16,185,129,0.15)] border border-emerald-500/30 px-10 py-3 rounded-xl shadow-lg backdrop-blur-md">
          <h2 className="text-xl md:text-3xl font-bold font-helvetica tracking-widest text-emerald-400 uppercase text-center">
            IV. Element: TAHTA || Kullanıcı Psikolojisi & Etkileşimi
          </h2>
        </div>

        {/* ─── ANA ALAN: YAN YANA BLOKLAR (items-stretch) ─── */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch w-full">
          
          {/* SOL TARAF: Algoritma ve Süreç Metni */}
          <div className="md:col-span-3 flex flex-col justify-between bg-slate-900/40 p-8 md:p-10 rounded-2xl border border-slate-800/60 backdrop-blur-md w-full">
            <div className="space-y-5">
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                Konsept hikayesi yolculuğumda büyük ölçekli bir projeye dönüştürmeden önce kullanıcıların sosyal medya
                algoritmalarında tepkilerini ölçmek için bir sayfa açtım. Amacım, bu dijital görsel hikayeciliğinin 
                algoritmada ne kadar yeri olduğu ve etkileşim verildiğiydi. 
              </p>
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                Ve hedefime ulaştım. Sosyal medya platformu, içeriklerimin algoritmada etkileşimine göre bana
                takviye vermeye başladı: yani platform, içeriklerimi destekliyordu. 
              </p>
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                Gönderi tasarımlarımı, karmaşık bir şablondan ziyade tasarıma ne kadar yeteneğim olduğunu ölçmek için
                basit tuttum: Fotoğraf üzerine yazı. Herhangi bir program olmadan, sadece 1:1 boyutunda ayarladığım 
                görsellerin üzerine okunabilir fontla beraber insanların içeriklerimi okumasını sağladım. 
              </p>
              <p className="text-slate-300 font-light text-base md:text-lg tracking-wide">
                Ve kendime aylık 100 takipçi sınırı koyarak bunda başarılı oldum. 
                Algoritma, benim gönderilerimi desteklerken kullanıcılar da sevdiği hikayelerin
                farklı bakış açısından üretilen teoriler üzerine düşünmeyi ve yorum yapmayı 
                seviyordu. Bu özelliği, 'işleyen demir ışıldar' mantığında tasarım konusunda 
                kendimi görmek için teoriler üretmeye ve farklı olanı getirmeye devam ettim.

              </p>
            </div>
          </div>

          {/* SAĞ TARAF: Yarım kalan etiketleri ve hizalamayı düzelttiğimiz görsel alanı */}
          <div className="md:col-span-2 flex flex-col w-full">
            <div className="relative w-full h-full min-h-100 group mb-4">
              
              {/* Arkadaki estetik yeşil gölge efekti */}
              <div className="absolute inset-0 bg-emerald-500/10 rounded-2xl transform translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"></div>
              
              {/* Ana Kutu */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl">
                <img 
                  src={heraData[0].image} 
                  alt="Kullanıcı Psikolojisi Analizi" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            
            <p className="text-xs font-light tracking-widest text-slate-400 font-helvetica uppercase text-center md:text-right w-full pr-1">
              Hera | Algoritma ve Metrik Yönetimi
            </p>
          </div>

        </div>

        {/* ─── ALT ALAN: AŞAĞI KAYDIRINCA GELECEK İKİ İSTATİSTİK KARTI ─── */}
        <div className="w-full space-y-8 pt-12 flex flex-col items-center">
          <div className="w-full text-center">
            <h3 className="text-lg font-bold font-helvetica tracking-wider text-slate-400 uppercase">
              Galeri & Süreç Ön İzlemeleri
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 w-full max-w-4xl justify-center">
            {projectCards.map((card) => (
              <div key={card.id} className="flex flex-col items-center space-y-4 w-full">
                
                {/* İstatistik ve Süreç Görselleri */}
                <div className="relative w-full aspect-3/4 rounded-2xl overflow-hidden shadow-xl border border-slate-800/80 backdrop-blur-md bg-slate-900/20 group">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-slate-950/30 transition-colors duration-300"></div>
                </div>

                {/* TikTok Harici Bağlantısı */}
                <a 
                  href="https://tiktok.com/@sadieshera" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs md:text-sm font-light tracking-wide text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-1 group/link"
                >
                  <span>{card.title} — TikTok'ta İncele</span>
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

export default Hera;