import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // یا اگر روش ۱ کار نکرد از './app' استفاده کن

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);