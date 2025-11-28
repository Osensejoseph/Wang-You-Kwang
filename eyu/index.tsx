import React from 'react';
import ReactDOM from 'react-dom/client';
import EYUApp from './EYUApp';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("找不到根元素來掛載應用程式");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <EYUApp />
  </React.StrictMode>
);
