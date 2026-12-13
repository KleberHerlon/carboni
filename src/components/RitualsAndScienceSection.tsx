import React from 'react';
import { RITUALS, SCIENCE_PILLARS } from '../data/catalog';
import './RitualsAndScienceSection.css';

export const RitualsSection: React.FC = () => (
  <section id="rituais" className="section section--bordered">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">A Prática do Tempo</span>
        <h2 className="heading-lg">Não é apenas aroma. É um marcador de hora.</h2>
        <p className="lead">
          Dois rituais breves para separar o despertar da quietude — com a mesma simplicidade de abrir uma janela ou apagar uma luz.
        </p>
        <div className="alchemical-divider" aria-hidden="true">
          <span>&#10022;</span>
        </div>
      </div>

      <div className="rituals-grid">
        {([
          { key: 'luz', data: RITUALS.luz },
          { key: 'trevas', data: RITUALS.trevas },
        ] as const).map(({ key, data }) => (
          <article key={key} className={`ritual-panel ritual-panel--${key}`}>
            <div>
              <span className="eyebrow">{data.eyebrow}</span>
              <h3 className="ritual-panel__title">{data.title}</h3>
            </div>
            <p className="ritual-panel__summary">{data.summary}</p>
            <div className="ritual-steps">
              {data.steps.map((step) => (
                <div key={step.num} className="ritual-step">
                  <span className="ritual-step__num">{step.num}</span>
                  <div>
                    <h4 className="ritual-step__title">{step.title}</h4>
                    <p className="ritual-step__text">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const ScienceSection: React.FC = () => (
  <section id="ciencia" className="section section--bordered">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">Psicologia &amp; Física da Percepção</span>
        <h2 className="heading-lg">Por que Luz &amp; Trevas organizam o olhar</h2>
        <p className="lead">
          Fundamentos reais de cronobiologia, temperatura de cor e memória olfativa aplicados à ambientação cotidiana.
        </p>
        <div className="alchemical-divider" aria-hidden="true">
          <span>&#10022;</span>
        </div>
      </div>

      <div className="science-grid">
        {SCIENCE_PILLARS.map((pillar) => (
          <article key={pillar.index} className="science-card">
            <span className="science-card__index">Princípio {pillar.index}</span>
            <h3 className="science-card__title">{pillar.title}</h3>
            <p className="science-card__text">{pillar.text}</p>
          </article>
        ))}
      </div>

      <p className="science-disclaimer">
        Nota de transparência: velas e sabonetes Carboni são peças de perfumaria artesanal e cosméticos de uso tópico. Não realizamos alegações nem promessas médicas, curativas ou terapêuticas.
      </p>
    </div>
  </section>
);
