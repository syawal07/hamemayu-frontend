import Header from './components/Header';
import Footer from './components/Footer';
import FaqAccordion from './components/FaqAccordion';
import Image from 'next/image';
import Link from 'next/link';
import { fetchAPI } from './lib/api';
import { SiteSettings, Feature, Faq } from './types/api';

async function getLandingData() {
  const [settings, features, faqs] = await Promise.all([
    fetchAPI<SiteSettings>('/settings', { cache: 'no-store' }),
    fetchAPI<Feature[]>('/features', { cache: 'no-store' }),
    fetchAPI<Faq[]>('/faqs', { cache: 'no-store' })
  ]);

  return { 
    settings: settings || null, 
    features: features || [], 
    faqs: faqs || []
  };
}

export default async function Home() {
  const { settings, features, faqs } = await getLandingData();

  const heroBg = settings?.hero_background 
    ? `http://127.0.0.1:8000/storage/${settings.hero_background}` 
    : "https://images.unsplash.com/photo-1584814352222-793540131495?q=80&w=2070";

  return (
    <main className="min-h-screen bg-[#F4F0EA] dark:bg-[#0B1426] selection:bg-golden-heritage selection:text-slate-900 transition-colors duration-500">
      
      <div className="absolute inset-0 z-0 opacity-20 dark:opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#111827 1px, transparent 1px), linear-gradient(90deg, #111827 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <Header />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden border-b-4 border-slate-900 dark:border-white/10">
        <div className="absolute inset-0 z-0 bg-[#F4F0EA] dark:bg-[#0B1426] transition-colors duration-500">
          <Image 
            src={heroBg} 
            alt="Hero Background" 
            fill
            className="object-cover opacity-100 transition-all duration-1000" 
            unoptimized 
            priority
          />
        </div>
        
        {/* Softened Gradient Overlays so the image looks natural */}
        <div className="absolute inset-0 z-0 bg-linear-to-r from-[#F4F0EA]/90 via-[#F4F0EA]/40 to-transparent dark:from-[#0B1426]/90 dark:via-[#0B1426]/50 dark:to-transparent transition-colors duration-500" />
        <div className="absolute inset-0 z-0 bg-linear-to-t from-[#F4F0EA] dark:from-[#0F1C35] via-transparent to-transparent transition-colors duration-500" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center mt-32">
          <div className="font-mono bg-slate-900 dark:bg-transparent text-golden-heritage px-4 py-1 font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-8 flex items-center gap-4 brutal-shadow dark:shadow-none border-2 border-slate-900 dark:border-transparent">
            Nusantara Digital City
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl text-slate-900 dark:text-white leading-tight mb-8 drop-shadow-xl transition-colors duration-500 uppercase tracking-tighter">
            {settings?.hero_title || 'Jelajahi Jiwa Yogyakarta'}
          </h1>

          <p className="text-lg md:text-xl text-slate-900 dark:text-slate-100 mb-12 leading-relaxed max-w-2xl font-mono font-medium transition-colors duration-500 bg-[#F4F0EA]/85 dark:bg-[#0B1426]/60 p-5 rounded-xl backdrop-blur-md brutal-border">
            {settings?.hero_subtitle || 'Padukan kecanggihan AI, peta interaktif, dan visualisasi memukau untuk mendalami warisan leluhur. Semua dalam genggaman.'}
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <Link href="/login" className="font-mono brutal-border brutal-shadow bg-golden-heritage text-slate-900 px-10 py-4 text-base font-bold hover:-translate-y-1 hover:translate-x-1 hover:shadow-none transition-all flex items-center justify-center gap-3">
              MULAI EKSPLORASI
            </Link>
          </div>
        </div>
      </section>

      {features.length > 0 && (
        <section id="fitur" className="py-32 px-6 bg-[#F4F0EA] dark:bg-[#0F1C35] relative">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-24">
              <h4 className="font-mono text-slate-900 dark:text-golden-heritage bg-golden-heritage dark:bg-transparent inline-block px-3 py-1 brutal-border dark:border-transparent text-sm font-bold tracking-widest uppercase mb-4">Fitur Ekosistem</h4>
              <h2 className="text-4xl md:text-6xl font-serif text-slate-900 dark:text-white uppercase tracking-tighter">Eksplorasi Tanpa Batas</h2>
            </div>
            <div className="flex flex-col gap-24">
              {features.map((feature, index) => (
                <div key={feature.id} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                    <h3 className="text-4xl text-slate-900 dark:text-golden-heritage font-bold uppercase mb-6">{feature.title}</h3>
                    <p className="text-slate-800 dark:text-slate-300 text-lg leading-relaxed mb-8 whitespace-pre-line font-mono">
                      {feature.description}
                    </p>
                  </div>
                  <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                    <div className="w-full aspect-video brutal-border brutal-shadow bg-white dark:bg-[#0B1426] relative overflow-hidden">
                      {feature.image && feature.image !== "" ? (
                       <Image 
                        src={`http://127.0.0.1:8000/storage/${feature.image}`} 
                        alt={feature.title} 
                        fill
                        className="object-cover transition-all duration-500"
                        unoptimized
                      />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-slate-400 bg-slate-200 dark:bg-slate-800">
                          [ VISUAL_ASSET_MISSING ]
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="faq" className="py-32 px-6 bg-white dark:bg-[#0B1426] border-t-4 border-slate-900 dark:border-white/10 relative">
        <div className="absolute inset-0 z-0 opacity-10 dark:opacity-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #111827 2px, transparent 2px)', backgroundSize: '24px 24px' }} />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
          <div className="lg:col-span-5">
            <h4 className="font-mono text-slate-900 dark:text-golden-heritage bg-golden-heritage dark:bg-transparent inline-block px-3 py-1 brutal-border dark:border-transparent text-sm font-bold tracking-widest uppercase mb-4">/ TANYA JAWAB</h4>
            <h2 className="text-5xl md:text-6xl text-slate-900 dark:text-white mb-8 uppercase tracking-tighter">Pusat Bantuan</h2>
            <p className="text-slate-800 dark:text-slate-400 text-lg font-mono">
              Temukan jawaban untuk pertanyaan yang paling sering diajukan oleh pengguna ekosistem digital kami.
            </p>
          </div>
          <div className="lg:col-span-7 brutal-border brutal-shadow bg-[#F4F0EA] dark:bg-[#0F1C35] p-8 md:p-12">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
