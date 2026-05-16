import Image from 'next/image';
import Link from 'next/link';
import GoogleLoginButton from '../components/GoogleLoginButton';
import { fetchAPI } from '../lib/api';
import { SiteSettings } from '../types/api';

async function getSettings() {
  return await fetchAPI<SiteSettings>('/settings', { cache: 'no-store' });
}

export default async function LoginPage() {
  const settings = await getSettings();

  const rightBgImage = settings?.hero_background 
    ? `http://127.0.0.1:8000/storage/${settings.hero_background}` 
    : "https://images.unsplash.com/photo-1584814352222-793540131495?q=80&w=2070";

  return (
    <main className="min-h-screen bg-[#F4F0EA] dark:bg-[#0B1426] flex transition-colors duration-500">
      
      <div className="w-full lg:w-5/12 flex flex-col justify-center px-8 sm:px-16 lg:px-20 relative z-10 border-r-4 border-slate-900 dark:border-white/10">
        
        <Link href="/" className="absolute top-8 left-8 sm:left-16 lg:left-20 font-mono text-slate-500 dark:text-slate-400 hover:text-golden-heritage flex items-center gap-2 transition-colors text-sm font-bold uppercase tracking-widest">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          KEMBALI_
        </Link>

        <div className="max-w-md w-full mx-auto mt-12 lg:mt-0">
          <div className="mb-12 relative h-12 w-32 md:w-40">
            {settings?.site_logo ? (
              <Image 
                src={`http://127.0.0.1:8000/storage/${settings.site_logo}`} 
                alt="Logo" 
                fill
                className="object-contain object-left dark:brightness-110 drop-shadow-md" 
                unoptimized 
              />
            ) : (
              <div className="text-3xl font-serif font-bold text-golden-heritage tracking-wide uppercase whitespace-nowrap">
                Hamemayu
              </div>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-6 leading-tight uppercase tracking-tighter">
            Akses<br/>Ekosistem<br/><span className="text-golden-heritage">Nusantara.</span>
          </h1>
          
          <p className="font-mono font-bold text-slate-800 dark:text-slate-400 text-sm leading-relaxed mb-10">
            [ OTORISASI DIPERLUKAN UNTUK MENGAKSES PORTAL DIGITAL DAN FITUR INTERAKTIF ]
          </p>

          <div className="mb-8">
            <GoogleLoginButton />
          </div>

          <p className="font-mono text-xs text-slate-600 dark:text-slate-500 leading-relaxed uppercase">
            Sistem melacak aktivitas Anda. Dengan masuk, Anda tunduk pada <span className="text-golden-heritage font-bold cursor-pointer hover:underline">Protokol Keamanan</span> dan <span className="text-golden-heritage font-bold cursor-pointer hover:underline">Privasi Data</span>.
          </p>
        </div>
      </div>

      <div className="hidden lg:block lg:w-7/12 relative bg-[#F4F0EA] dark:bg-[#0F1C35] p-8">
        <div className="w-full h-full brutal-border brutal-shadow relative overflow-hidden bg-slate-200 dark:bg-slate-800">
          <Image 
            src={rightBgImage} 
            alt="Pemandangan Nusantara" 
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-700" 
            priority
            unoptimized 
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
          
          <div className="absolute bottom-10 left-10">
            <div className="bg-white dark:bg-[#0B1426] font-mono brutal-border px-6 py-3 text-slate-900 dark:text-white text-sm font-bold uppercase tracking-widest shadow-lg">
              SYSTEM_ID: {settings?.site_name || 'HAMEMAYU'}
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}