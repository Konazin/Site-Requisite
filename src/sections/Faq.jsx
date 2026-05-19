import React, { useState } from 'react';
import { FAQ_ITEMS } from '../assets/constants';
import styles from './Faq.module.css';

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.item} ${open ? styles.open : ''}`}>
      <button className={styles.question} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>{q}</span>
        <span className={styles.icon} aria-hidden>{open ? '−' : '+'}</span>
      </button>
      <div className={styles.answer} aria-hidden={!open}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <section className={styles.section} id="faq">
      <h2 className={styles.title}>Perguntas frequentes</h2>
      <div className={styles.list}>
        {FAQ_ITEMS.map((item) => (
          <FaqItem key={item.q} {...item} />
        ))}
      </div>
    </section>
  );
}
