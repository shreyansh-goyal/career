import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
const app = <StrictMode><App /></StrictMode>;

// The build pre-renders the page to plain HTML (so search engines and AI crawlers can read it),
// then React hydrates it here. In `npm run dev` there is no pre-rendered HTML, so we render normally.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
