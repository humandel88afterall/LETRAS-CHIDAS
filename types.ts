
export type Theme = 'light' | 'dark';
export type Language = 'en' | 'es';
export type Tab = 'convert' | 'favorites' | 'settings';

export interface FontStyle {
  name: {
    en: string;
    es: string;
  };
  category: {
    en: string;
    es: string;
  };
  transform: (text: string) => string;
}
