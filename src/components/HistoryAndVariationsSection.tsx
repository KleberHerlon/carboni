import React from 'react';
import { VARIATIONS } from '../data/catalog';
import './HistoryAndVariationsSection.css';

export const HistorySection: React.FC = () => (
  <section id="historia" className="section section--bordered">
    <div className="container history-grid">
      <figure className="history-media" style={{ margin: 0 }}>
        <img
          src="/images/historia-carbono.jpg"
          alt="Emblema C de carvão negro rachado com veios de brasa dourada transformando-se em diamante facetado nas pontas com chama fina ao centro"
          loading="lazy"
        />
        <figcaption className="history-caption">
          Do carvão ao diamante, pelo fogo e pelo aroma &mdash; a matéria-prima em travessia.
        </figcaption>
      </figure>

      <div className="history-body">
        <div>
          <span className="eyebrow">Origem &amp; Alquimia da Matéria</span>
          <h2 className="heading-xl">Carbono: o mesmo elemento em extremos opostos</h2>
        </div>

        <p>
          Na tabela periódica, a fuligem fosca do <strong>carvão</strong> e a transparência cristalina do{' '}
          <strong>diamante</strong> compartilham o mesmo número atômico: <strong>carbono (Z = 6)</strong>. O que separa a sombra absoluta da refração da luz é apenas o arranjo dos átomos sob pressão, tempo e calor.
        </p>

        <p>
          A tradição alquímica nomeou essa travessia em fases: <strong>nigredo</strong> — o enegrecimento, a matéria bruta, o recolhimento na noite — e <strong>albedo</strong> — a purificação, o clareamento e o retorno à claridade. Cada vela acesa reencena esse gesto em escala íntima: cera sólida atravessada por uma chama que transforma matéria em luz e memória olfativa.
        </p>

        <p>
          O nome <strong>Carboni</strong> vem do próprio sobrenome familiar, enraizado nessa linhagem material onde fogo, resina, pedra e botânica deixam de ser opostos e passam a compor um único ciclo diário.
        </p>

        <span className="history-signature">&mdash; Ateliê Carboni · Alquimia Aromática</span>

        <div className="history-metrics">
          <div>
            <span className="history-metric__value">100%</span>
            <span className="history-metric__label">Blend vegetal sem parafina</span>
          </div>
          <div>
            <span className="history-metric__value">Z = 6</span>
            <span className="history-metric__label">Carvão e diamante</span>
          </div>
          <div>
            <span className="history-metric__value">2 Mundos</span>
            <span className="history-metric__label">Nigredo &amp; Albedo</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const VariationsSection: React.FC = () => (
  <section id="variacoes" className="section section--bordered">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">Iconografia do Selo</span>
        <h2 className="heading-lg">Quatro variações, uma travessia</h2>
        <p className="lead">
          Quatro leituras do mesmo selo circular — sempre com o C de diamante e carvão, o eclipse central, Saturno com anel e uma única lua crescente.
        </p>
        <div className="alchemical-divider" aria-hidden="true">
          <span>&#10022;</span>
        </div>
      </div>

      <div className="variations-grid">
        {VARIATIONS.map((item, idx) => (
          <article
            key={item.roman}
            className={`variation-card ${idx === 0 ? 'variation-card--active' : ''}`}
          >
            <div className="variation-card__media">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </div>
            <div className="variation-card__body">
              <span className="variation-card__roman">Variação {item.roman}</span>
              <h3 className="variation-card__title">{item.title}</h3>
              <span className="variation-card__status">{item.status}</span>
              <p className="variation-card__desc">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
