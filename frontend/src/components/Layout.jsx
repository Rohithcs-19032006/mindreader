import React from 'react';
import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Disclaimer from './Disclaimer';
import ParticleBackground from './ParticleBackground';

export default function Layout() {
  const { t } = useTranslation();
  const { user, logout, isAdmin } = useAuth();
  const { dark, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-mint-50 to-blue-50 dark:from-calm-navy dark:via-[#1a1a2e] dark:to-[#16213e] text-gray-800 dark:text-cyan-100/90 transition-colors">
      <ParticleBackground />
      <Disclaimer />
      <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-calm-blue/20 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <motion.span className="text-xl font-semibold gradient-text" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            {t('appName')}
          </motion.span>
          <nav className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggle}
              className="p-2 rounded-lg bg-white/20 dark:bg-white/10 hover:bg-white/30 text-sm"
              aria-label={dark ? t('lightMode') : t('darkMode')}
            >
              {dark ? '☀️' : '🌙'}
            </button>
            <select
              className="bg-white/20 dark:bg-white/10 rounded-lg px-2 py-1 text-sm border-0"
              defaultValue={localStorage.getItem('mindreader-lang') || 'en'}
              onChange={(e) => {
                const lang = e.target.value;
                localStorage.setItem('mindreader-lang', lang);
                window.location.reload();
              }}
            >
              <option value="en">EN</option>
              <option value="hi">हिंदी</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>
            {user ? (
              <>
                <a href={isAdmin ? '/admin' : '/dashboard'} className="text-sm hover:underline">{t('dashboard')}</a>
                <button type="button" onClick={logout} className="text-sm px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30">
                  {t('logout')}
                </button>
              </>
            ) : (
              <>
                <a href="/login" className="text-sm hover:underline">{t('login')}</a>
                <a href="/signup" className="text-sm px-3 py-1 rounded-lg bg-calm-blue/80 text-white hover:bg-calm-blue">{t('signup')}</a>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="pt-16 pb-24 sm:pb-28 px-4 sm:px-6 relative z-10 min-h-[60vh]">
        <Outlet />
      </main>
    </div>
  );
}
