import React from 'react';

export function SiteHeader({ home = false }) {
  const page = home ? '' : 'index.html';

  return (
    <header className="site-header">
      <div className="site-shell site-header-inner">
        <a className="site-mark" href="index.html" aria-label="Nicholas Vittitow, home">NV</a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href={`${page}#projects`}>Projects</a>
          <a href={`${page}#about`}>About</a>
          <span aria-disabled="true">Resume</span>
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
              <span aria-disabled="true">Resume</span>
            </div>
          </nav>
        </div>
        <p className="site-copyright">© 2026 Nicholas Vittitow</p>
      </div>
    </footer>
  );
}
