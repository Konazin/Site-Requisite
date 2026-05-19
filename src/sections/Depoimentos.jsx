import React from 'react';
import SectionLabel from '../components/SectionLabel';
import { DEPOIMENTOS } from '../assets/constants';
import styles from './Depoimentos.module.css';

function DepCard({ initials, name, city, text }) {
  return (
    <div className={styles.card}>
      <p className={styles.stars}>★★★★★</p>
      <p className={styles.text}>{text}</p>
      <div className={styles.author}>
        <div className={styles.avatar}>{initials}</div>
        <div>
          <p className={styles.name}>{name}</p>
          <p className={styles.city}>{city}</p>
        </div>
      </div>
    </div>
  );
}

export default function Depoimentos() {
  return (
    <section className={styles.section} id="depoimentos">
      <SectionLabel>Depoimentos</SectionLabel>
      <h2 className={styles.title}>
        Quem já negociou com a Requisite, <span className="text-accent">recomenda!</span>
      </h2>
      <p className={styles.sub}>
        Veja o que nossos clientes dizem sobre a experiência de antecipar seu RPV com a Requisite.
      </p>

      <div className={styles.grid}>
        {DEPOIMENTOS.map((d) => (
          <DepCard key={d.name} {...d} />
        ))}
      </div>
    </section>
  );
}
