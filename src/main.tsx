import ReactDOM from 'react-dom/client';
import React from 'react';
import App from './App.tsx';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element is not found');
}

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
