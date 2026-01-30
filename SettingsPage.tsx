
import React from 'react';
import { AppSettings, Language } from '../types';
import { APP_COLORS } from '../constants';

interface SettingsPageProps {
  nickname: string;
  userId: string;
  settings: AppSettings;
  setSettings: (settings: Partial<AppSettings>) => void;
  t: (key: any) => string;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ nickname, userId, settings, setSettings, t }) => {
  const languages: { label: string; value: Language }[] = [
    { label: '繁體中文', value: 'zh-Hant' },
    { label: '简体中文', value: 'zh-Hans' },
    { label: 'English', value: 'en' },
    { label: '日本語', value: 'ja' },
  ];

  const fontSizes: ('small' | 'medium' | 'large')[] = ['small', 'medium', 'large'];

  return (
    <div className="space-y-12 py-4">
      {/* Profile Info */}
      <section className="p-6 bg-white dark:bg-white/5 bg-opacity-30 rounded-3xl space-y-4">
        <div>
          <label className="text-[10px] uppercase tracking-widest opacity-30 dark:opacity-50 block mb-1">{t('nickname')}</label>
          <div className="text-lg font-title" style={{ color: APP_COLORS.brown }}>{nickname}</div>
        </div>
        {/* User ID section removed completely from UI */}
      </section>

      {/* Language */}
      <section className="space-y-4">
        <label className="text-[10px] uppercase tracking-widest opacity-30 dark:opacity-50 block ml-2">{t('language_label')}</label>
        <div className="grid grid-cols-2 gap-3">
          {languages.map(lang => (
            <button
              key={lang.value}
              onClick={() => setSettings({ language: lang.value })}
              className={`p-4 rounded-2xl text-sm border transition-all ${settings.language === lang.value ? 'bg-white dark:bg-white/10 border-transparent shadow-sm' : 'border-gray-200 dark:border-white/10 opacity-60'}`}
              style={{ color: settings.language === lang.value ? APP_COLORS.brown : 'inherit' }}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </section>

      {/* Font Size */}
      <section className="space-y-4">
        <label className="text-[10px] uppercase tracking-widest opacity-30 dark:opacity-50 block ml-2">{t('font_size')}</label>
        <div className="flex gap-3">
          {fontSizes.map(size => (
            <button
              key={size}
              onClick={() => setSettings({ fontSize: size })}
              className={`flex-1 p-3 rounded-2xl text-xs border transition-all ${settings.fontSize === size ? 'bg-white dark:bg-white/10 border-transparent shadow-sm' : 'border-gray-200 dark:border-white/10 opacity-60'}`}
              style={{ color: settings.fontSize === size ? APP_COLORS.brown : 'inherit' }}
            >
              {t(size as any)}
            </button>
          ))}
        </div>
      </section>

      {/* Toggles */}
      <div className="space-y-4">
        {/* Daily Quote Toggle */}
        <section className="flex items-center justify-between p-5 bg-white dark:bg-white/5 bg-opacity-30 rounded-2xl">
          <span className="text-sm opacity-80">{t('show_quote')}</span>
          <button
            onClick={() => setSettings({ showQuote: !settings.showQuote })}
            className={`w-12 h-6 rounded-full transition-colors relative`}
            style={{ backgroundColor: settings.showQuote ? APP_COLORS.green : '#D1D1D1' }}
          >
            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${settings.showQuote ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </section>

        {/* Dark Mode Toggle */}
        <section className="flex items-center justify-between p-5 bg-white dark:bg-white/5 bg-opacity-30 rounded-2xl">
          <span className="text-sm opacity-80">{t('dark_mode')}</span>
          <button
            onClick={() => setSettings({ isDarkMode: !settings.isDarkMode })}
            className={`w-12 h-6 rounded-full transition-colors relative`}
            style={{ backgroundColor: settings.isDarkMode ? APP_COLORS.brown : '#D1D1D1' }}
          >
            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${settings.isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
