import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/bbh-bartle/latin-400.css';
import '@fontsource/overpass-mono/latin-300.css';
import '@fontsource/overpass-mono/latin-400.css';
import '@fontsource/overpass-mono/latin-500.css';
import '@fontsource/overpass-mono/latin-700.css';
import './styles.css';
import Home from './Home';
import DesignSystem from './DesignSystem';
import EmployeeTablet from './EmployeeTablet';
import RetailerSaas from './RetailerSaas';

const pages = { Home, DesignSystem, EmployeeTablet, RetailerSaas };
const Page = pages[document.body.dataset.page];
createRoot(document.querySelector('#app')).render(<Page />);

function scrollToFragment() {
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView();
}

requestAnimationFrame(() => requestAnimationFrame(scrollToFragment));
