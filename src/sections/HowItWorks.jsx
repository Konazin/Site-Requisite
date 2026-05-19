import React from 'react';
import SectionLabel from '../components/SectionLabel';
import { STEPS, WA_VENDEDOR } from '../assets/constants';
import styles from './HowItWorks.module.css';

function StatCard({ num, desc, accent }) {
  return (
    <div className={`${styles.statCard} ${accent ? styles.statCardAccent : ''}`}>
      <p className={styles.statNum}>{num}</p>
      <p className={styles.statDesc}>{desc}</p>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className={styles.section} id="como-funciona">
      <div className={styles.text}>
        <SectionLabel>Como funciona</SectionLabel>
        <h2>
          Negociação simples, transparente e{' '}
          <span className="text-accent">sem complicações</span>
        </h2>
        <p className={styles.intro}>
          Com a Requisite, você antecipa o recebimento do seu RPV Federal com total segurança e comodidade.
          Nosso sistema analisa seu processo, apresenta uma proposta personalizada e realiza o pagamento de
          forma rápida — tudo sem precisar sair de casa.
        </p>

        <ol className={styles.steps}>
          {STEPS.map((step, i) => (
            <li key={step.num} className={styles.stepItem}>
              {i < STEPS.length - 1 && <span className={styles.stepLine} />}
              <div className={styles.stepCircle}>{step.num}</div>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <a className="btn-primary" href={WA_VENDEDOR} target="_blank" rel="noreferrer">
          Quero vender meu RPV
        </a>
      </div>

      <div className={styles.stats}>
        <StatCard num="+R$ 2MM" desc="em créditos judiciais já negociados na plataforma com segurança e agilidade" />
        <div className={styles.statRow}>
          <StatCard num="24h" desc="Prazo máximo para recebimento após assinatura" />
          <StatCard num="100%" desc="Digital, sem precisar sair de casa" />
        </div>
        <StatCard accent num="Natal/RN" desc="Empresa sediada em Natal, atendendo todo o Brasil com suporte jurídico especializado" />
      </div>
    </section>
  );
}
