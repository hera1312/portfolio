import React from "react";

function Vitrin() {

    const vitrinData = [
        {
            id: 1,
            image: '/fonts/images/eticaret1.png'
        },
        {
            id: 2,
            image: '/fonts/images/cdc.png'
        },
    ];
    const vitrinCards = [
        {
            id: 3,
            image: '/fonts/images/vitrin1.png',
            title: "Kart Yapısı",
            description: "Sıralı olarak 3 ürünü yan yana dizdik ve responsive tasarımda alt alta olacak şekilde tek ürün ayarladık.",

        },
        {
            id: 4,
            image: '/fonts/images/menü1.png',
            title: "Menü",
            description: "Sade ve hızlı bir menü tasarlayarak kullanıcıda seçim algısı oluşturduk; yani navigasyonda istediği kısma kolay ve hızlı bir şekilde gidebilir.",

        },
        {
            id: 5,
            image: '/fonts/images/form.png',
            title: "Form Sayfası",
            description: "Randevu oluşturulması için basit bir form sayfası oluşturuldu. Buradan gelen verileri Charles de Coursey kaydedecek.",

        },
    ];

    return (
        <section id="eticaret" className="w-full py-24 px-8 md:px-16 bg-transparent flex flex-col items-center">
            <div className="max-w-5xl w-full flex flex-col items-center space-y-24">

                
                <div className="bg-[rgba(16,185,129,0.15)] border border-emerald-500/30 px-10 py-3 rounded-xl shadow-lg backdrop-blur-md">
                    <h4 className="text-xl md:text-3xl font-bold font-helvetica tracking-widest text-emerald-400 uppercase text-center">
                        élegance.
                    </h4>
                </div>

                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch w-full">
                    <div className="md:col-span-3 flex flex-col justify-between bg-slate-900/40 p-8 md:p-10 rounded-2xl border border-slate-800/60 backdrop-blur-md w-full">
                        <div className="space-y-5">
                            <h4 className="text-xl font-bold font-helvetica tracking-tight text-white">
                                React JS & Tailwind CSS
                            </h4>
                            <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                                React JS ve Tailwind CSS eğitimlerimi tamamladıktan sonra yetkinliklerimi test
                                etmek için ayrı bir e-ticaret vitrini konsept hikayesiyle projeme başladım.
                            </p>
                            <h4 className="text-xl font-bold font-helvetica tracking-tight text-white">
                                Konsept Oluşturma 
                            </h4>
                            <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                                Bir "to-do app" ya da "ekle-çıkar alışveriş sepeti" yapmak yerine konsepte bütünlük 
                                kazandırmak adına küçük ölçekli bir proje olmasına karar verdim ve bunu yine en sevdiğim 
                                oyun üzerinden bir göreve atıfta bulunarak yapmak istedim. Hedefim, React JS ve Tailwind 
                                CSS üzerinde hakimiyet sağlamak, App JSX üzerinde yapılandırmayı öğrenmek, tasarım sürecinde
                                yerel yolları adapte edebilmek -özellikle kullanmak istediğim fontları, animasyonları ve
                                renk paletlerini- ve buton kontrollerini sağlayarak kullanıcı davranışı ve psikolojisini
                                satın almaya ikna etmekti. 
                            </p>
                        </div>
                    </div>

                    <div className="md:col-span-2 flex flex-col w-full">
                        <div className="relative w-full h-full min-h-[300px] group">
                            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl">
                                <img 
                                    src={vitrinData[0].image}
                                    alt="E-Ticaret Vitrin"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>
                </div> 


                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-stretch w-full mt-24">
                    <div className="md:col-span-2 flex flex-col w-full order-2 md:order-1">
                        <div className="relative w-full h-full min-h-[300px] group">
                            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl">
                                <img 
                                    src={vitrinData[1].image}
                                    alt="Charles de Coursey"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-3 flex flex-col justify-between bg-slate-900/40 p-8 md:p-10 rounded-2xl border border-slate-800/60 backdrop-blur-md w-full order-1 md:order-2">
                        <div className="space-y-5">
                            <h4 className="text-xl font-bold font-helvetica tracking-tight text-white">
                                Konsept Hikayesi
                            </h4>
                            <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                                Sene 1899. Saint Denis'nin belediye başkanı Henri Lemiux, evinde bir parti
                                düzenleyecek. Çok sayıda devlet memuru ve elit kesimi ağırlayacağı için 
                                terzimiz Charles de Coursey, kendi reklamını yaparak hem bu parti koleksiyonunu
                                hem de müşteri devamlılığını sağlamak adına bizden reklam talep ediyor.
                            </p>
                            <h5 className="text-xl font-bold font-helvetica tracking-tight text-white">
                                İzlediğim Stratejiler
                            </h5>
                            <p className="text-slate-300 font-light leading-relaxed text-base md:text-lg tracking-wide">
                                Öncelikle hedef kitle belirlendi: elitler.<br />
                                Daha sonrasında piyasada en iyisi olarak geçen Gucci sitesi analiz edildi.<br />
                                Parti için ayrı bir koleksiyon reklamı yapıldı. <br />
                                Minimalist, göz yormayan ve mobil uyumlu sayfalar tasarlandı. <br />
                                Hedefimiz: Charles de Coursey'in işini iyi yapan bir terzi olarak 
                                randevu sistemiyle çalışması. <br />
                                de Coursey'in parçaları "el emeği göz nuru" olarak pazarlandı. <br />
                                Aynı zamanda dönem koşulları gözetilerek de Coursey'in defterine
                                not alabilmesi için randevu formu oluşturuldu.
                                Daha sonrasında Vercel ile canlı yayına alındı.
                            </p>
                        </div>
                    </div>
                </div> 
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                    {vitrinCards.map((card) => (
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
        </section>
    );
}

export default Vitrin;