import React, { useRef, useState } from 'react';

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export function SiteHeader({ home = false }) {
  const page = home ? '' : 'index.html';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <div className="site-shell site-header-inner">
        <a className="site-mark" href="index.html" aria-label="Nicholas Vittitow, home">NV</a>
        <button
          className="site-menu-toggle"
          type="button"
          ref={menuButton}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span className="site-menu-icon" aria-hidden="true" />
        </button>
        <nav className="site-nav" id="site-navigation" aria-label="Main navigation">
          <a href={`${page}#projects`} onClick={() => setMenuOpen(false)}>Projects</a>
          <a href={`${page}#about`} onClick={() => setMenuOpen(false)}>About</a>
          <a href={resumeUrl} target="_blank" rel="noopener" aria-label="Resume PDF (opens in a new tab)" onClick={() => setMenuOpen(false)}>Resume</a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ home = false }) {
  const page = home ? '' : 'index.html';

  return (
    <footer className="site-footer">
      <div className="site-shell">
        <div className="site-footer-main">
          <a className="site-mark" href="index.html" aria-label="Nicholas Vittitow, home">NV</a>
          <nav className="site-footer-links" aria-label="Footer navigation">
            <div>
              <a href={`${page}#projects`}>Projects</a>
              <a href="design-system.html">SaaS Design System</a>
              <a href="employee-tablet.html">Employee Tablet</a>
              <a href="retailer-saas.html">Retailer SaaS</a>
            </div>
            <div>
              <p>About</p>
              <a href={`${page}#about`}>About Me</a>
              <a href={resumeUrl} target="_blank" rel="noopener" aria-label="Resume PDF (opens in a new tab)">Resume</a>
            </div>
          </nav>
        </div>
        <p className="site-copyright">© 2026 Nicholas Vittitow</p>
      </div>
    </footer>
  );
}
