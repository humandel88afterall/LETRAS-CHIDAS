
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { fontStyles } from './services/fontStyles';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { FontStyle, Theme, Language, Tab } from './types';
import { TABS, STRINGS } from './constants';
import { ConvertIcon, FavoritesIcon, SettingsIcon, CopyIcon, StarIcon } from './components/icons';
import { Toast } from './components/Toast';

const App: React.FC = () => {
  const [theme, setTheme] = useLocalStorage<Theme>('theme', 'dark');
  const [language, setLanguage] = useLocalStorage<Language>('language', 'es');
  const [favorites, setFavorites] = useLocalStorage<string[]>('favorites', []);
  
  const [activeTab, setActiveTab] = useState<Tab>('convert');
  const [inputText, setInputText] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const toggleLanguage = () => {
    setLanguage(prevLang => (prevLang === 'es' ? 'en' : 'es'));
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToastMessage(STRINGS[language].copied);
      setTimeout(() => setToastMessage(null), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      setToastMessage(STRINGS[language].copyError);
      setTimeout(() => setToastMessage(null), 2000);
    });
  };

  const toggleFavorite = (styleName: string) => {
    setFavorites(prev => 
      prev.includes(styleName) 
        ? prev.filter(name => name !== styleName)
        : [...prev, styleName]
    );
  };
  
  const strings = STRINGS[language];

  const displayedStyles = useMemo(() => {
    if (activeTab === 'favorites') {
      return fontStyles.filter(style => favorites.includes(style.name[language]));
    }
    return fontStyles;
  }, [activeTab, favorites, language]);

  const renderContent = () => {
    switch (activeTab) {
      case 'settings':
        return (
          <div className="p-6 space-y-6">
            <h2 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{strings.settingsTitle}</h2>
            <div className="p-4 bg-surface-light dark:bg-surface-dark rounded-lg shadow">
              <div className="flex items-center justify-between">
                <span className="text-text-primary-light dark:text-text-primary-dark">{strings.theme}</span>
                <button onClick={toggleTheme} className="px-4 py-2 text-white rounded-md bg-primary-light dark:bg-primary-dark hover:opacity-90 transition-opacity">
                  {theme === 'light' ? strings.switchToDark : strings.switchToLight}
                </button>
              </div>
            </div>
             <div className="p-4 bg-surface-light dark:bg-surface-dark rounded-lg shadow">
              <div className="flex items-center justify-between">
                <span className="text-text-primary-light dark:text-text-primary-dark">{strings.language}</span>
                <button onClick={toggleLanguage} className="px-4 py-2 text-white rounded-md bg-primary-light dark:bg-primary-dark hover:opacity-90 transition-opacity">
                  {language === 'es' ? strings.switchToEnglish : strings.switchToSpanish}
                </button>
              </div>
            </div>
            <div className="p-4 bg-surface-light dark:bg-surface-dark rounded-lg shadow text-center">
              <h3 className="font-semibold mb-2 text-text-primary-light dark:text-text-primary-dark">{strings.monetizationTitle}</h3>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4">{strings.monetizationDesc}</p>
              <button className="w-full px-4 py-2 font-bold text-white rounded-md bg-gradient-to-r from-primary-light to-secondary-light dark:from-primary-dark dark:to-secondary-dark hover:opacity-90 transition-opacity">
                {strings.goPremium}
              </button>
            </div>
          </div>
        );
      case 'favorites':
        if (favorites.length === 0) {
          return <div className="p-6 text-center text-text-secondary-light dark:text-text-secondary-dark">{strings.noFavorites}</div>;
        }
      // Fall through to default for 'convert' and 'favorites'
      default:
        return (
          <div className="space-y-4 p-4 md:p-6">
            {displayedStyles.map((style) => (
              <StyleCard 
                key={style.name.en}
                style={style}
                inputText={inputText}
                isFavorite={favorites.includes(style.name[language])}
                onCopy={handleCopyToClipboard}
                onToggleFavorite={toggleFavorite}
                language={language}
              />
            ))}
          </div>
        );
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col font-sans bg-background-light dark:bg-background-dark">
      <main className="flex-1 overflow-y-auto pb-28">
        <div className="sticky top-0 z-10 p-4 md:p-6 bg-background-light dark:bg-background-dark bg-opacity-80 dark:bg-opacity-80 backdrop-blur-md">
            <h1 className="text-3xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary-light dark:from-primary-dark dark:to-secondary-dark">
              {strings.appName}
            </h1>
            <p className="text-center text-sm text-text-secondary-light dark:text-text-secondary-dark">{strings.appSlogan}</p>
            {activeTab !== 'settings' && (
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={strings.placeholder}
                className="w-full p-3 mt-4 text-lg border-2 border-surface-light dark:border-surface-dark rounded-lg resize-none h-28 bg-surface-light dark:bg-surface-dark text-text-primary-light dark:text-text-primary-dark focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:outline-none"
              />
            )}
        </div>
        {renderContent()}
      </main>

      <Toast message={toastMessage} />
      
      <nav className="fixed bottom-0 left-0 right-0 z-20 flex justify-around border-t border-surface-dark dark:border-surface-dark bg-surface-light dark:bg-surface-dark bg-opacity-80 dark:bg-opacity-80 backdrop-blur-md">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex flex-col items-center p-3 text-xs transition-colors ${
              activeTab === tab.id 
                ? 'text-primary-light dark:text-primary-dark' 
                : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
            }`}
          >
            {tab.id === 'convert' && <ConvertIcon className="w-6 h-6 mb-1" />}
            {tab.id === 'favorites' && <FavoritesIcon className="w-6 h-6 mb-1" />}
            {tab.id === 'settings' && <SettingsIcon className="w-6 h-6 mb-1" />}
            <span className={activeTab === tab.id ? 'font-bold' : ''}>{strings[tab.labelKey]}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

interface StyleCardProps {
  style: FontStyle;
  inputText: string;
  isFavorite: boolean;
  onCopy: (text: string) => void;
  onToggleFavorite: (name: string) => void;
  language: Language;
}

const StyleCard: React.FC<StyleCardProps> = React.memo(({ style, inputText, isFavorite, onCopy, onToggleFavorite, language }) => {
  const transformedText = useMemo(() => {
    return style.transform(inputText || STRINGS[language].placeholder);
  }, [inputText, style, language]);

  const handleCardClick = useCallback(() => {
    if (inputText) {
      onCopy(transformedText);
    }
  }, [inputText, transformedText, onCopy]);

  const handleCopyClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onCopy(transformedText);
  }, [transformedText, onCopy]);

  const handleFavoriteClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(style.name[language]);
  }, [style, language, onToggleFavorite]);

  return (
    <div 
      className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-md p-4 flex flex-col space-y-3 cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all"
      onClick={handleCardClick}
    >
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">{style.name[language]}</h3>
        <div className="flex items-center space-x-3">
          <button onClick={handleCopyClick} className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors" aria-label="Copy">
            <CopyIcon className="w-5 h-5" />
          </button>
          <button onClick={handleFavoriteClick} className={`${isFavorite ? 'text-secondary-light dark:text-secondary-dark' : 'text-text-secondary-light dark:text-text-secondary-dark'} hover:text-secondary-light dark:hover:text-secondary-dark transition-colors`} aria-label="Favorite">
            <StarIcon className="w-6 h-6" filled={isFavorite} />
          </button>
        </div>
      </div>
      <p className="text-lg text-text-primary-light dark:text-text-primary-dark break-words whitespace-pre-wrap">
        {transformedText}
      </p>
    </div>
  );
});

export default App;
