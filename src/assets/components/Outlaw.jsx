import React from "react";

function Outlaw() {
  
  const outlawData = [
    {
      id: 1,
      image: '/fonts/images/colter.png',
    },
  ];

  
  const outlawCards = [
    {
      id: 2,
      title: "LANDING: HTML, CSS, BOOTSTRAP",
      description: 'Mobil uyumlu olması için Bootstrap ızgara (grid) sistemi kullanıldı. Hedef, kullanıcıda merak tetiklemek ve butona bastırmak.',
      image: '/fonts/images/outlaw1.png'
    },
    {
      id: 3,
      title: "KANUNSUZ KREASYON",
      description: 'Gönderi tasarımına benzer bir şekilde çalışma kağıdı gibi görseller hazırlandı ve açıklama olarak kurallar tanıtıldı. Burada da saf halde HTML ve CSS, mobil uyumlu olması için Bootstrap sistemi kullanıldı.',
      image: '/fonts/images/outlaw2.png',
    },
    {
      id: 4,
      title: "ARKA PLAN",
      description: 'Sadece temel JavaScript yazabilmek ve prensiplerine hakim olabilmek için tek parça halinde JavaScript animasyon fonksiyonu eklendi ve carousel tarzında bir slayt oluşturuldu.',
      image: '/fonts/images/outlaw3.png',
    },
  ];

  return (
    <section id="outlaw" className="w-full py-24 px-8 md:px-16 bg-transparent flex flex-col items-center">
      <div className="max-w-5xl w-full flex flex-col items-center space-y-24">
        
        
        <div className="bg-[rgba(16,185,129,0.15)] border border-emerald-500/30 px-10 py-3 rounded-xl shadow-lg backdrop-blur-md">
          <h2 className="text-xl md:text-3xl font-bold font-helvetica tracking-widest text-emerald-400 uppercase text-center">
            HERA THE OUTLAW || Demo & Yaşayan Proje
          </h2>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch w-full">
          
          
          <div className="md:col-span-3 flex flex-col justify-between bg-slate-900/40 p-8 md:p-10 rounded-2xl border border-slate-800/60 backdrop-blur-md w-full">
            <div className="space-y-5">
              <h4 className="text-xl font-bold font-helvetica tracking-tight text-white">
                Projenin İlk Basamağı
              </h4>
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                "HERA THE OUTLAW" projesi, kar amacı gütmeyen açık kaynaklı dil öğrenme projesidir.
              </p>
              
              <h4 className="text-xl font-bold font-helvetica tracking-tight text-white">
                Pazar Gezegeni
              </h4>
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                Oyun konseptiyle başlattığım bu projenin ana temasını oluşturmadan önce dil okullarının/dershanelerin
                ne durumda olduğunu araştırmak için sosyal medya kanallarını araştırdım ve gelen yorumları analiz
                ettim. Lisede dil bölümünde kaynak eksikliğinden dolayı binlerce çalışma kağıdı, gramer testleri,
                rapor tarzında çözümlemeler ve sadece numaralarla başarıyı ölçen denemeler... YKS'den önce çözdüğüm
                denemelerde resmen 35 doğru, 45 yanlış gibi sonuçlar alıyordum ama sınavda tam 70 net yaptım. Çünkü 
                başarısız olduğuma inanıyordum. Benim gibi birçok insan da bu yoldaydı: öğrenmek istiyor ama ne yapacağını
                bilmiyordu. Oyunlara Türkçe dil desteği isteyen topluluğu da değerlendirerek oyunlarla İngilizce 
                öğrenilebileceğinin, üstelik bağlamsal olduğu için gayet mümkün olduğuna inanarak bir açık kaynak
                projesine girişmek istedim.
              </p>
              
              <h4 className="text-xl font-bold font-helvetica tracking-tight text-white">
                Konsept Hikayesi
              </h4>
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                Bunun için oluşturduğum isim "heralawless", kullanıcı davranışı gözetme hedefiyle
                kurduğum sayfanın başka bir "branch"ıydı. "Flawless" ve "lawless" kelimelerinin 
                birleşimi olarak Yunan mitolojisinde kraliçe olan tanrıça Hera'yı "kusursuz", 
                kendi tasarım ve konsept oluşturma ruhum için "kanunsuz" hikayesiyle buluşturarak
                "heralawless" ortaya çıktı.
              </p>
              
              <h4 className="text-xl font-bold font-helvetica tracking-tight text-white">
                Kullandığım Yazılım Dilleri
              </h4>
              <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                Bu süreçte HTML ve CSS bilgimin yanı sıra Bootstrap eğitimimi de tamamlayarak bilgilerimi 
                test edeceğim bir demo yayımladım. 
              </p>
            </div>
          </div>

         
          <div className="md:col-span-2 flex flex-col w-full">
            
            <div className="relative w-full h-full min-h-100 group mb-4">
              
              <div className="absolute inset-0 rounded-2xl transform translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"></div>
              
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl">
                
                <img 
                  src={outlawData[0].image} 
                  alt="Hera The Outlaw Analiz"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            
            <p className="text-xs font-light tracking-widest text-slate-400 font-helvetica uppercase text-center md:text-right w-full pr-1">
              Outlaw | Konsept ve Arayüz Tasarımı
            </p>
          </div>

        </div>

        <div className="w-full space-y-8 pt-12 flex flex-col items-center">
          <div className="w-full text-center">
            <h3 className="text-lg font-bold font-helvetica tracking-wider text-slate-400 uppercase">
              Galeri & Süreç Ön İzlemeleri
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {outlawCards.map((card) => (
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
                    href={card.targetId} 
                    className="flex flex-col items-center text-center space-y-2 group/link w-full px-2"
                >
                    <span className="text-base font-bold font-helvetica text-slate-200 group-hover/link:text-emerald-400 transition-colors duration-300">
                        {card.title}
                    </span>

                    <span className="text-xs md:text-sm font-light leading-relaxed text-slate-400 group-hover/link:text-slate-300 transition-colors duration-300">
                        {card.description}
                    </span>
                
                </a>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Outlaw;