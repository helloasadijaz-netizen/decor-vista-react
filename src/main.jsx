import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/style.css';
import './styles/about.css';
import './styles/service.css';
import './styles/blog.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
