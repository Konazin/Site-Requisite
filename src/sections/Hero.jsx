import React from 'react';
import Logo from '../components/Logo';
import { WA_VENDEDOR } from '../assets/constants';
import styles from './Hero.module.css';

function HeroCard() {
  return (
    <div className={styles.cardStack}>
      {/* Accent card */}
      <div className={styles.cardAccent}>
        <p className={styles.cardAccentLabel}>Pagamento em</p>
        <p className={styles.cardAccentValue}>24h úteis</p>
      </div>

      {/* Main card */}
      <div className={styles.cardMain}>
        <p className={styles.cardLabel}>Seu processo</p>
        <p className={styles.cardTitle}>Antecipe seu RPV em 4 passos simples</p>
        <ul className={styles.miniSteps}>
          {['Envie seus dados e processo', 'Receba sua proposta exclusiva', 'Assine digitalmente', 'Dinheiro na conta'].map((s, i) => (
            <li key={i} className={styles.miniStep}>
              <span className={styles.miniNum}>{i + 1}</span>
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom stat */}
      <div className={styles.cardStat}>
        <p className={styles.statLabel}>Já transacionados</p>
        <p className={styles.statValue}>+R$ 2MM</p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.content}>
        <span className={styles.eyebrow}>Requisite Ativos Judiciais</span>
        <h1>
          Transforme seu{' '}
          <em className={styles.em}>RPV Federal</em>{' '}
          em dinheiro hoje mesmo
        </h1>
        <p className={styles.sub}>
          Venda seu crédito judicial de forma rápida, segura e 100% online.
          Receba sua proposta em minutos e o pagamento em até 24h úteis.
        </p>
        <div className={styles.btns}>
          <a className="btn-primary" href={WA_VENDEDOR} target="_blank" rel="noreferrer">
            Quero vender meu RPV
          </a>
          <a className="btn-secondary" href="#investir">
            Quero investir em RPVs
          </a>
        </div>
        <div className={styles.badges}>
          {['Melhores taxas do mercado', '100% Online', 'Pagamento em 24h'].map((b) => (
            <span key={b} className={styles.badge}>
              <span className={styles.dot} />
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.visual}>
        <HeroCard />
      </div>
    </section>
  );
}
