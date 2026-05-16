"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { fetchAPI } from '../lib/api';
import { SiteSettings, User } from '../types/api';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [siteLogo, setSiteLogo] = useState<string | null>(null);
  const [siteName, setSiteName] = useState<string>("Hamemayu");
  const [user, setUser] = useState<User | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'ID' | 'EN'>('ID');

  useEffect(() => {
    async function fetchSettings() {
      const data = await fetchAPI<SiteSettings>('/settings');
      if (data) {
        setSiteLogo(data.site_logo || null);
        setSiteName(data.site_name || "Hamemayu");
      }
    }
    fetchSettings();
  }, []);

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('hamemayu_token');
      
      if (!token) {
        setUser(null);
        return;
      }

      const userData = await fetchAPI<User>('/user/profile', { requireAuth: true });
      
      if (userData) {
        setUser(userData);
      } else {
        localStorage.removeItem('hamemayu_token');
        setUser(null);
      }
    };

    fetchUserProfile();
    window.addEventListener('authChange', fetchUserProfile);
    return () => window.removeEventListener('authChange', fetchUserProfile);
  }, []);

  const handleLogout = async () => {
    const token = localStorage.getItem('hamemayu_token');
    if (token) {
      await fetchAPI('/auth/logout', { method: 'POST', requireAuth: true });
    }
    localStorage.removeItem('hamemayu_token');
    document.cookie = "hamemayu_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    
    setUser(null);
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
    window.dispatchEvent(new Event('authChange'));
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ID' ? 'EN' : 'ID');
  };

  return (
    <header className="absolute top-0 w-full z-50 px-4 md:px-6 py-6 flex justify-center">
      <div className="max-w-5xl w-full bg-white/95 dark:bg-[#0B1426]/95 backdrop-blur-md brutal-border brutal-shadow rounded-full px-5 md:px-8 py-3 flex items-center justify-between transition-colors duration-500 relative">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3 z-20 shrink-0">
          {siteLogo && siteLogo !== "" ? (
            <div className="relative h-8 md:h-10 w-32 md:w-40">
              <Image 
                src={`http://127.0.0.1:8000/storage/${siteLogo}`} 
                alt={siteName} 
                fill
                className="object-contain object-left dark:brightness-110 drop-shadow-sm transition-all duration-500" 
                unoptimized 
              />
            </div>
          ) : (
            <span className="font-serif font-bold text-xl text-golden-heritage">{siteName}</span>
          )}
        </Link>

        {/* MOBILE HAMBURGER BUTTON */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden z-20 w-10 h-10 flex items-center justify-center rounded-full brutal-border bg-[#F4F0EA] dark:bg-[#0F1C35] text-slate-900 dark:text-golden-heritage"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex gap-8 text-sm font-mono font-bold text-slate-900 dark:text-slate-300">
          <Link href="/" className="hover:text-golden-heritage transition-colors">/{language === 'EN' ? 'HOME' : 'BERANDA'}</Link>
          <Link href="#fitur" className="hover:text-golden-heritage transition-colors">/{language === 'EN' ? 'FEATURES' : 'FITUR'}</Link>
          <Link href="#faq" className="hover:text-golden-heritage transition-colors">/FAQ</Link>
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden md:flex items-center gap-3 md:gap-4 shrink-0">
          <ThemeToggle />
          
          <button 
            onClick={toggleLanguage}
            className="w-10 h-10 rounded-full brutal-border bg-[#F4F0EA] dark:bg-[#0F1C35] font-mono text-xs font-bold text-slate-900 dark:text-golden-heritage flex items-center justify-center hover:-translate-y-0.5 transition-transform"
            aria-label="Toggle Language"
            title={language === 'EN' ? 'Switch to Indonesian' : 'Switch to English'}
          >
            {language}
          </button>
          
          {user ? (
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-3 pl-3 pr-1 py-1 bg-[#F4F0EA] dark:bg-[#0B1426] brutal-border hover:-translate-y-0.5 transition-transform duration-300 rounded-full"
              >
                <span className="font-mono text-sm font-bold text-slate-900 dark:text-white max-w-24 truncate transition-colors duration-500">
                  {user.name.split(' ')[0]}
                </span>
                <Image 
                  src={user.avatar || "https://ui-avatars.com/api/?name=User&background=FFD662&color=000"} 
                  alt={user.name} 
                  width={32} 
                  height={32} 
                  className="rounded-full bg-slate-200 dark:bg-slate-800" 
                  unoptimized
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-4 w-56 bg-white dark:bg-[#0B1426] brutal-border brutal-shadow py-2 flex flex-col z-50">
                  <div className="px-4 py-3 border-b-2 border-slate-900 dark:border-white/10 mb-2">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate mt-1">{user.email}</p>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="px-4 py-2 font-mono text-sm font-bold text-left text-red-600 dark:text-red-400 hover:bg-[#F4F0EA] dark:hover:bg-white/5 transition-colors"
                  >
                    [ {language === 'EN' ? 'LOGOUT' : 'KELUAR'} ]
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link 
              href="/login" 
              className="bg-golden-heritage text-slate-900 px-6 py-2.5 rounded-full font-mono text-sm font-bold brutal-border hover:-translate-y-1 transition-transform whitespace-nowrap"
            >
              {language === 'EN' ? 'LOGIN' : 'MASUK'}
            </Link>
          )}
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {isMobileMenuOpen && (
          <div className="absolute top-[110%] left-0 w-full bg-white dark:bg-[#0B1426] brutal-border brutal-shadow rounded-2xl flex flex-col p-6 md:hidden z-50 gap-6">
            <nav className="flex flex-col gap-4 text-base font-mono font-bold text-slate-900 dark:text-slate-300">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>/{language === 'EN' ? 'HOME' : 'BERANDA'}</Link>
              <Link href="#fitur" onClick={() => setIsMobileMenuOpen(false)}>/{language === 'EN' ? 'FEATURES' : 'FITUR'}</Link>
              <Link href="#faq" onClick={() => setIsMobileMenuOpen(false)}>/FAQ</Link>
            </nav>
            
            <div className="h-px w-full bg-slate-900 dark:bg-white/10" />

            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <ThemeToggle />
                <button 
                  onClick={toggleLanguage}
                  className="w-10 h-10 rounded-full brutal-border bg-[#F4F0EA] dark:bg-[#0F1C35] font-mono text-xs font-bold text-slate-900 dark:text-golden-heritage flex items-center justify-center"
                >
                  {language}
                </button>
              </div>

              {user ? (
                <button onClick={handleLogout} className="font-mono text-sm font-bold text-red-600 dark:text-red-400">
                  [ {language === 'EN' ? 'LOGOUT' : 'KELUAR'} ]
                </button>
              ) : (
                <Link 
                  href="/login" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-golden-heritage text-slate-900 px-6 py-2.5 rounded-full font-mono text-sm font-bold brutal-border"
                >
                  {language === 'EN' ? 'LOGIN' : 'MASUK'}
                </Link>
              )}
            </div>

            {user && (
              <div className="flex items-center gap-3 mt-2">
                <Image 
                  src={user.avatar || "https://ui-avatars.com/api/?name=User&background=FFD662&color=000"} 
                  alt={user.name} 
                  width={40} 
                  height={40} 
                  className="rounded-full brutal-border" 
                  unoptimized
                />
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                  <p className="font-mono text-xs text-slate-500 truncate">{user.email}</p>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </header>
  );
}