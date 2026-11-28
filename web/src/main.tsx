import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { listenForInstallPrompt } from './lib/install-prompt';
import './design-tokens/tokens.css';
import './styles/base.css';
import './styles/home.css';
import './styles/cave.css';
import './styles/wine.css';
import './styles/confirm.css';
import './styles/dark.css';
import { initTheme } from './lib/theme';

// L'invitation à installer la PWA arrive dès le chargement : elle est gardée pour « Mon compte ».
listenForInstallPrompt();
// Thème avant le premier affichage : pas de flash clair en mode sombre.
initTheme();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
