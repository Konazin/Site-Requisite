import React from 'react';
import SectionLabel from '../components/SectionLabel';
import DiffIcon from '../components/DiffIcon';
import { BROKER_LIST, BROKER_FEATURES, WA_BROKER } from '../assets/constants';
import styles from './Broker.module.css';

export default function Broker() {
  return (
    <section className={styles.section} id="broker">
      <div className={styles.inner}>
        <div className={styles.text}>
          <SectionLabel light>Parceiros</SectionLabel>
          <h2 className={styles.title}>
            Seja um <span className="text-accent">Broker</span>
          </h2>
          <p className={styles.desc}>
            A Requisite atua com parceiros no mercado de RPV e Precatório Federal e oferece uma
            estrutura pronta para quem quer crescer nesse segmento. Uma parceria com mais apoio
            técnico, clareza operacional e segurança em cada etapa.
          </p>

          <ul className={styles.list}>
            {BROKER_LIST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <a className="btn-primary" href={WA_BROKER} target="_blank" rel="noreferrer">
            Quero ser Broker
          </a>
        </div>

        <div className={styles.features}>
          {BROKER_FEATURES.map((f) => (
            <div key={f.title} className={styles.feature}>
              <div className={styles.featureIcon}>
                <DiffIcon name={f.icon} size={20} />
              </div>
              <div>
                <p className={styles.featureTitle}>{f.title}</p>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
