
import React from 'react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 px-6 py-3 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 text-sm font-semibold rounded-full shadow-lg z-50 animate-fade-in-out">
      {message}
    </div>
  );
};

// Add this to your index.html <style> tag or a css file if you prefer
/*
@keyframes fadeInOut {
  0% { opacity: 0; transform: translate(-50%, 10px); }
  10%, 90% { opacity: 1; transform: translate(-50%, 0); }
  100% { opacity: 0; transform: translate(-50%, 10px); }
}
.animate-fade-in-out {
  animation: fadeInOut 2s ease-in-out forwards;
}
*/

// For pure Tailwind, we can configure this in tailwind.config.js, but for CDN we add it to a style tag in index.html
// Let's modify index.html to include this animation. It's cleaner. Wait, the prompt says no css files. I will use inline style with react which is not allowed. I will use tailwind classes to approximate the animation on mount/unmount. For a toast this is tricky without extra libraries. Let's make it simpler - it will just appear and disappear. The parent component's timeout will handle its removal from the DOM.
