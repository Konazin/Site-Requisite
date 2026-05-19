import React from 'react';
import Logo from '../components/Logo';
import { NAV_LINKS } from '../assets/constants';
import styles from './Footer.module.css';

export default function Footer() {
  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <a href="#hero" className={styles.logo} onClick={() => handleNav('#hero')}>
        <Logo size={24} />
        <span className={styles.logoText}>Requisite</span>
      </a>

      <p className={styles.copy}>
        © 2026 Requisite Ativos Judiciais. Todos os direitos reservados.
        <br />
        Natal, Rio Grande do Norte — Brasil
      </p>

      <nav className={styles.links} aria-label="Links do rodapé">
        {NAV_LINKS.map((link) => (
          <button
            key={link.href}
            className={styles.link}
            onClick={() => handleNav(link.href)}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </footer>
  );
}
