import React from 'react';
import SectionLabel from '../components/SectionLabel';
import DiffIcon from '../components/DiffIcon';
import { DIFERENCIAIS } from '../assets/constants';
import styles from './Diferenciais.module.css';

export default function Diferenciais() {
  return (
    <section className={styles.section} id="diferenciais">
      <SectionLabel light>Nossos diferenciais</SectionLabel>
      <h2 className={styles.title}>
        Por que escolher a <span className="text-accent">Requisite</span>
      </h2>

      <div className={styles.grid}>
        {DIFERENCIAIS.map((item) => (
          <div key={item.title} className={styles.card}>
            <div className={styles.iconWrap}>
              <DiffIcon name={item.icon} size={22} />
            </div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardDesc}>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
