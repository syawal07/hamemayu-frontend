import Link from 'next/link';
import Image from 'next/image';
import { fetchAPI } from '../lib/api';
import { SiteSettings } from '../types/api';

async function getSettings() {
  return await fetchAPI<SiteSettings>('/settings', { cache: 'no-store' });
}

export default async function Footer() {
  const settings = await getSettings();

  return (
    <footer className="bg-slate-50 dark:bg-[#0B1426] border-t-4 border-slate-900 dark:border-white/10 pt-20 pb-10 px-6 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              {settings?.site_logo && settings.site_logo !== "" && (
               <Image 
                 src={`http://127.0.0.1:8000/storage/${settings.site_logo}`} 
                 alt="Logo" 
                 width={120} 
                 height={32} 
                 className="h-8 w-auto object-contain grayscale opacity-80 transition-all duration-500" 
                 style={{ width: "auto", height: "auto" }}
                 unoptimized
               />
              )}
              <div className="text-2xl font-serif font-bold text-golden-heritage tracking-wide uppercase">
                {settings?.site_name || 'Hamemayu'}
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8 max-w-sm transition-colors duration-500">
              {settings?.footer_text || 'Melestarikan dan mengenalkan kekayaan budaya Nusantara melalui teknologi modern.'}
            </p>
            <div className="flex gap-4">
              {settings?.social_links?.map((social, index) => (
                <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="w-12 h-12 brutal-border bg-white dark:bg-[#0F1C35] hover:bg-golden-heritage dark:hover:bg-golden-heritage hover:-translate-y-1 flex items-center justify-center text-slate-900 dark:text-white hover:text-slate-900 dark:hover:text-slate-900 transition-all">
                  <span className="font-mono text-xs font-bold uppercase">{social.platform.substring(0, 2)}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 lg:col-span-2 lg:col-start-7">
            <h4 className="font-mono text-slate-900 dark:text-white font-bold mb-6 tracking-widest uppercase">/ Navigasi</h4>
            <ul className="flex flex-col gap-4 text-sm font-mono text-slate-600 dark:text-slate-400 font-bold">
              <li><Link href="#fitur" className="hover:text-golden-heritage transition-colors">FITUR</Link></li>
              <li><Link href="#faq" className="hover:text-golden-heritage transition-colors">TANYA JAWAB</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 lg:col-span-4">
            <h4 className="text-2xl font-serif text-slate-900 dark:text-white font-bold mb-4">Siap Menjelajahi Nusantara?</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
              Mulai petualangan budaya Anda hari ini. Akses seluruh ekosistem digital dalam satu genggaman.
            </p>
            <Link 
              href="/login"
              className="inline-block px-8 py-4 bg-golden-heritage text-slate-900 font-mono text-sm font-bold brutal-border brutal-shadow hover:-translate-y-1 hover:translate-x-1 hover:shadow-none transition-all"
            >
              COBA SEKARANG
            </Link>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t-2 border-slate-900 dark:border-white/10 font-mono text-xs font-bold text-slate-900 dark:text-slate-400 gap-4 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} {settings?.site_name || 'Hamemayu'}. SYSTEM ONLINE.</p>
        </div>
      </div>
    </footer>
  );
}