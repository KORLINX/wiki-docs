import React from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import styles from './styles.module.css';

const navItems = [
  {label: 'GUIDES', to: '/docs/Network/'},
  {label: 'TUTORIALS', to: '/docs/Tutorials/Tutorials_Intro/'},
];

const externalItems = [
  {label: 'KORLINX', href: 'https://www.korlinx.com/'},
  {label: 'KORLAB', href: 'https://www.korlinx.com/korlab'},
];

function SearchFallback() {
  return (
    <div className={styles.searchFallback} aria-hidden="true">
      <img src="/img/header/search.svg" alt="" />
    </div>
  );
}

function HeaderSearch() {
  return (
    <div className={styles.headerSearch}>
      <BrowserOnly fallback={<SearchFallback />}>
        {() => {
          const SearchBar = require('@theme/SearchBar').default;
          return <SearchBar />;
        }}
      </BrowserOnly>
    </div>
  );
}

function ExternalLink({label, href, onClick}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={styles.externalLink}
      onClick={onClick}
    >
      <span>{label}</span>
      <img src="/img/header/external-link.svg" alt="" />
    </a>
  );
}

export default function Header() {
  const {pathname} = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const isNavItemActive = (item) => {
    const isTutorial = pathname.startsWith('/docs/Tutorials/');
    return item.label === 'TUTORIALS' ? isTutorial : pathname.startsWith('/docs/') && !isTutorial;
  };

  return (
    <header className={`navbar ${styles.siteHeader}`}>
      <div className={styles.headerInner}>
        <div className={styles.headerStart}>
          <Link to="/" className={styles.brand} aria-label="KORLINX Wiki home">
            <img src="/img/logo-dark.svg" alt="KORLINX" />
            <span>WIKI</span>
          </Link>

          <nav className={styles.navMenu} aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link
                to={item.to}
                key={item.label}
                className={isNavItemActive(item) ? styles.navLinkActive : undefined}
                aria-current={isNavItemActive(item) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.headerEnd}>
          <HeaderSearch />

          <div className={styles.externalMenu}>
            {externalItems.map((item) => (
              <ExternalLink key={item.label} {...item} />
            ))}
          </div>

          <a
            href="https://github.com/KORLINX/wiki-docs"
            target="_blank"
            rel="noreferrer"
            aria-label="KORLINX Wiki on GitHub"
            className={styles.githubLink}
          >
            <img src="/img/header/github.svg" alt="" />
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className={styles.mobileMenuButton}
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M4 6.75A.75.75 0 0 1 4.75 6h14.5a.75.75 0 0 1 0 1.5H4.75A.75.75 0 0 1 4 6.75Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H4.75A.75.75 0 0 1 4 12Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H4.75A.75.75 0 0 1 4 17.25Z"
              />
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className={styles.mobileMenuPanel} aria-label="Mobile navigation">
          <HeaderSearch />
          {navItems.map((item) => (
            <Link
              to={item.to}
              key={item.label}
              className={isNavItemActive(item) ? styles.navLinkActive : undefined}
              aria-current={isNavItemActive(item) ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          {externalItems.map((item) => (
            <ExternalLink key={item.label} {...item} onClick={() => setIsMenuOpen(false)} />
          ))}
        </nav>
      )}
    </header>
  );
}
