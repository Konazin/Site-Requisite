import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { NAV_LINKS, WA_VENDEDOR } from '../assets/constants';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = document.querySelectorAll('section[id], div[id]');
      let current = '';
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#hero" className={styles.logo} onClick={() => handleNav('#hero')}>
        <Logo size={30} />
        <span className={styles.logoText}>Requisite</span>
      </a>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <button
              className={`${styles.link} ${activeSection === link.href.slice(1) ? styles.active : ''}`}
              onClick={() => handleNav(link.href)}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      <a className={styles.cta} href={WA_VENDEDOR} target="_blank" rel="noreferrer">
        Vender meu RPV
      </a>

      <button
        className={styles.burger}
        aria-label="Abrir menu"
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerOpen : ''}`} />
        <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerOpen : ''}`} />
        <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerOpen : ''}`} />
      </button>
    </nav>
  );
}
