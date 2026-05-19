import React from 'react';
import { WA_VENDEDOR } from '../assets/constants';
import styles from './CtaFinal.module.css';

export default function CtaFinal() {
  return (
    <section className={styles.section} id="investir">
      <h2>Antecipe seu RPV com segurança e receba em até 24h</h2>
      <p>
        Nossa plataforma utiliza inteligência artificial para validar automaticamente processos,
        gerar documentos e agilizar cada etapa. Comece agora — e veja seu crédito virar dinheiro no mesmo dia.
      </p>
      <a className="btn-dark" href={WA_VENDEDOR} target="_blank" rel="noreferrer">
        Quero vender meu RPV agora
      </a>
    </section>
  );
}
