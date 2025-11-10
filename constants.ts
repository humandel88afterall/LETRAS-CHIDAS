
import type { Tab } from './types';

type TabDefinition = {
  id: Tab;
  labelKey: keyof typeof STRINGS.en;
};

export const TABS: TabDefinition[] = [
  { id: 'convert', labelKey: 'navConvert' },
  { id: 'favorites', labelKey: 'navFavorites' },
  { id: 'settings', labelKey: 'navSettings' },
];

export const STRINGS = {
  en: {
    appName: 'Letras Chidas',
    appSlogan: 'Turn your letters into something unique',
    placeholder: 'Type here...',
    copied: 'Text copied!',
    copyError: 'Failed to copy',
    navConvert: 'Convert',
    navFavorites: 'Favorites',
    navSettings: 'Settings',
    settingsTitle: 'Settings',
    theme: 'Theme',
    switchToDark: 'Switch to Dark',
    switchToLight: 'Switch to Light',
    language: 'Language',
    switchToSpanish: 'Switch to Spanish',
    switchToEnglish: 'Switch to English',
    monetizationTitle: 'Enjoying the app?',
    monetizationDesc: 'Remove ads and unlock exclusive styles with our Premium version.',
    goPremium: 'Go Premium ✨',
    noFavorites: 'You haven\'t added any favorite styles yet. Tap the star on a style to save it here!',
  },
  es: {
    appName: 'Letras Chidas',
    appSlogan: 'Convierte tus letras en algo único',
    placeholder: 'Escribe aquí...',
    copied: '¡Texto copiado!',
    copyError: 'Error al copiar',
    navConvert: 'Convertir',
    navFavorites: 'Favoritos',
    navSettings: 'Ajustes',
    settingsTitle: 'Ajustes',
    theme: 'Tema',
    switchToDark: 'Cambiar a Oscuro',
    switchToLight: 'Cambiar a Claro',
    language: 'Idioma',
    switchToSpanish: 'Cambiar a Español',
    switchToEnglish: 'Cambiar a Inglés',
    monetizationTitle: '¿Te gusta la app?',
    monetizationDesc: 'Elimina anuncios y desbloquea estilos exclusivos con la versión Premium.',
    goPremium: 'Hazte Premium ✨',
    noFavorites: 'Aún no has añadido estilos favoritos. ¡Toca la estrella en un estilo para guardarlo aquí!',
  },
};
