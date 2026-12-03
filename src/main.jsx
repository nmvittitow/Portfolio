import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/bbh-bartle/latin-400.css';
import '@fontsource/overpass-mono/latin-300.css';
import '@fontsource/overpass-mono/latin-400.css';
import '@fontsource/overpass-mono/latin-500.css';
import '@fontsource/overpass-mono/latin-700.css';
import './styles.css';
import './redesign.css';
import Home from './Home';
import DesignSystem from './DesignSystem';
import EmployeeTablet from './EmployeeTablet';
import RetailerSaas from './RetailerSaas';

const pages = { Home, DesignSystem, EmployeeTablet, RetailerSaas };
const Page = pages[document.body.dataset.page];
function Portfolio() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    });
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealing');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-reveal], .case-study > div').forEach(node => observer.observe(node));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <Page />;
}

createRoot(document.querySelector('#app')).render(<Portfolio />);
