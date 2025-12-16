import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx'; // Koneksi 1

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App /> {/* Ini yang ditampilkan pertama kali */}
  </StrictMode>
);