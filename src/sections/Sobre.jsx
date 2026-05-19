import React from 'react';
import SectionLabel from '../components/SectionLabel';
import { WA_VENDEDOR } from '../assets/constants';
import styles from './Sobre.module.css';

const STATS = [
  { num: '+R$ 2MM', label: 'Transacionados' },
  { num: '24h',    label: 'Prazo máximo' },
  { num: '100%',   label: 'Digital' },
  { num: '⭐ 10',  label: 'Avaliação clientes' },
];

export default function Sobre() {
  return (
    <section className={styles.section} id="sobre">
      <div className={styles.visual}>
        <div className={styles.bigNum} aria-hidden>RJ</div>
        <div className={styles.card}>
          <p className={styles.cardText}>
            A Requisite Ativos Judiciais é uma empresa sediada em Natal, Rio Grande do Norte,
            especializada na compra de RPVs (Requisições de Pequeno Valor) e Precatórios Federais.
            Nosso foco é oferecer soluções rápidas, práticas e econômicas para pessoas que possuem
            esses créditos judiciais e desejam antecipar o recebimento, transformando-os em liquidez imediata.
          </p>
          <div className={styles.statsGrid}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <p className={styles.statNum}>{s.num}</p>
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.text}>
        <SectionLabel>Sobre a Requisite</SectionLabel>
        <h2>
          Uma plataforma especializada em{' '}
          <span className="text-accent">antecipação de RPV Federal</span>
        </h2>
        <p>
          Somos especialistas em transformar sonhos em realidade. Nossa missão é auxiliar nossos clientes,
          oferecendo antecipação de crédito para beneficiários de RPV Federal. Sempre com agilidade,
          segurança e respeito aos sonhos e valores de cada cliente.
        </p>
        <p>
          Nossa plataforma utiliza inteligência artificial para validar automaticamente processos,
          coletar informações, gerar documentos, acompanhar prazos e agilizar cada etapa da negociação.
        </p>
        <ul className={styles.list}>
          {[
            'Centenas de processos negociados com sucesso',
            'Suporte jurídico especializado em RPV e Precatórios',
            'Tecnologia integrada para análise segura',
            'Atendimento humanizado e personalizado',
            'Zero burocracia — tudo digital',
          ].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a className="btn-primary" href={WA_VENDEDOR} target="_blank" rel="noreferrer">
          Falar com a equipe
        </a>
      </div>
    </section>
  );
}
