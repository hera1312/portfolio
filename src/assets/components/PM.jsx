import React from "react";

function PostMortem() {
  
  const lessons = [
    {
      id: 1,
      category: "Git & Versiyon Kontrolü",
      title: "Dizin Yönetimi ve Commit Temizliği",
      problem: "Projenin ilk aşamalarında terminalde doğrudan 'git add .' komutunu çalıştırarak ana dizindeki bazı gereksiz dosyaları da sahneye (stage) ekledim. Klasörün içine girmeden işlem yapmak dosya yapısını karmaşıklaştırdı.",
      solution: "Klasör yapısını ve dosya ağacını terminal üzerinden daha sıkı takip etmeye başladım. 'git status' komutunu bir refleks haline getirerek, sadece ilgili klasörün içine girdikten sonra nokta atışı eklemeler yapmayı alışkanlık edindim."
    },
    {
      id: 2,
      category: "Proje Mimarisi",
      title: "Dosya Yapısı ve Bileşen Hiyerarşisi",
      problem: "Geliştirme sürecinin başında dosya yapısını tam olarak planlamadan kodlamaya geçtim. Bu durum, bileşenler (components) ve stiller arttıkça aradığım dosyayı bulmamı zorlaştırdı.",
      solution: "Post-it'ler ve dijital şemalar üzerinde klasör hiyerarşisini (Assets, Components, Context, Hooks) önceden kurgulamanın önemini kavradım. Gelecek projelerde kod yazmaya başlamadan önce ilk günü tamamen mimari planlamaya ayıracağım."
    },
    {
        id: 3,
        category: "Render Etme",
        title: "Kullanılan Görseller",
        problem: "Görsellerin mobil uyumu.",
        solution: "Öznesi tek ve ortada olan görselleri tercih etmeli.",
    },
  ];

  return (
    <article id="post-mortem" className="w-full py-24 px-8 md:px-16 bg-transparent flex flex-col items-center">
      <div className="max-w-4xl w-full flex flex-col space-y-12">
        
        
        <header className="border-b border-slate-800 pb-8 space-y-4">
          <div className="inline-block bg-red-500/10 border border-red-500/30 px-4 py-1 rounded-full text-xs font-semibold tracking-wider text-red-400 uppercase">
            Case Study // Özyineleme
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-helvetica text-white tracking-tight">
            Post-Mortem: Hatalar, Deneyimler ve Çıkarılan Dersler
          </h1>
          <p className="text-slate-400 font-light text-base md:text-lg leading-relaxed">
            Gelişim süreci sadece çalışan kodlardan ibaret değildir; tökezlediğimiz ve o hatalardan 
            çıkardığımız dersler bizi asıl yazılımcı yapan unsurlardır. İşte bu projeyi inşa ederken 
            yaptığım hatalar ve geleceğe bıraktığım notlar.
          </p>
        </header>

        
        <section className="space-y-12">
          {lessons.map((item) => (
            <div 
              key={item.id} 
              className="bg-slate-900/30 border border-slate-800/60 p-8 rounded-2xl backdrop-blur-md space-y-4 transition-all duration-300 hover:border-slate-700/80"
            >
              
              <div className="space-y-1">
                <span className="text-xs font-medium tracking-widest text-emerald-400 uppercase font-mono">
                  {item.category}
                </span>
                <h2 className="text-xl md:text-2xl font-bold text-slate-100">
                  {item.id}. {item.title}
                </h2>
              </div>

              
              <div className="space-y-2 pt-2">
                <h4 className="text-sm font-semibold tracking-wider text-red-400 uppercase font-mono">
                  Karşılaşılan Sorun / Hata:
                </h4>
                <p className="text-slate-300 font-light leading-relaxed text-sm md:text-base">
                  {item.problem}
                </p>
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-800/40">
                <h4 className="text-sm font-semibold tracking-wider text-emerald-400 uppercase font-mono">
                    Çözüm: 
                </h4>
                <p className="text-slate-300 font-light leading-relaxed text-sm md:text-base">
                    {item.solution}
                </p>
                
                
              </div>

            </div>
          ))}
        </section>

        
        <footer className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-xl text-center">
          <p className="text-xs md:text-sm text-slate-400 font-light italic">
            "Hata yapmak bir kusur değil; aynı hatayı iki kez yapmak bir tercihtir. Kod kırılır, mantık gelişir."
          </p>
        </footer>

      </div>
    </article>
  );
}

export default PostMortem;