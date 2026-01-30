
import React, { useState } from 'react';
import { User, Language } from '../types';
import { APP_COLORS } from '../constants';

interface UserSetupProps {
  onComplete: (user: User) => void;
  t: (key: any) => string;
}

const UserSetup: React.FC<UserSetupProps> = ({ onComplete, t }) => {
  const [nickname, setNickname] = useState('');

  const generateID = () => {
    const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < 128; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) return;

    const browserLang = navigator.language.startsWith('zh') ? 
      (navigator.language.includes('TW') || navigator.language.includes('HK') ? 'zh-Hant' : 'zh-Hans') :
      (navigator.language.startsWith('ja') ? 'ja' : 'en');

    const newUser: User = {
      id: generateID(),
      nickname: nickname.trim(),
      settings: {
        language: browserLang as Language,
        fontSize: 'medium',
        showQuote: true,
        isDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches
      }
    };
    onComplete(newUser);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 page-transition bg-beige dark:bg-darkBg transition-colors duration-400">
      <div className="w-full max-w-sm space-y-10 text-center">
        <h1 className="text-4xl font-title" style={{ color: APP_COLORS.brown }}>{t('app_name')}</h1>
        <p className="opacity-60 dark:opacity-80 text-sm tracking-widest">{t('welcome')}</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder={t('enter_nickname')}
            className="w-full bg-white dark:bg-white/10 bg-opacity-50 rounded-2xl px-6 py-4 border-none focus:ring-1 transition-all text-center dark:text-white"
            autoFocus
          />
          <button
            type="submit"
            disabled={!nickname.trim()}
            className="w-full py-4 rounded-2xl text-white transition-all disabled:opacity-30"
            style={{ backgroundColor: APP_COLORS.brown }}
          >
            {t('start_journey')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserSetup;
