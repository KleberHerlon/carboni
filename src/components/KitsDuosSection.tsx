import React from 'react';
import { useCart } from '../context/CartContext';
import { KITS_DUOS, formatBRL } from '../data/catalog';
import './KitsDuosSection.css';

export const KitsDuosSection: React.FC = () => {
  const { addItem } = useCart();

  return (
    <section id="kits" className="section section--bordered">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Combinações Luz &amp; Trevas</span>
          <h2 className="heading-lg">Três Kits Duos para atravessar o dia</h2>
          <p className="lead">
            Conjuntos fechados que unem a claridade da manhã e o recolhimento da noite, com economia discreta em relação às peças avulsas.
          </p>
          <div className="alchemical-divider" aria-hidden="true">
            <span>&#10022;</span>
          </div>
        </div>

        <div className="kits-grid">
          {KITS_DUOS.map((kit) => {
            const saving = kit.separatePrice - kit.price;
            return (
              <article key={kit.id} className="kit-card">
                <div className="kit-card__media">
                  <img src={kit.image} alt={kit.alt} loading="lazy" />
                </div>
                <div className="kit-card__body">
                  <span className="kit-card__sub">{kit.subtitle}</span>
                  <h3 className="kit-card__title">{kit.name}</h3>
                  <p className="kit-card__desc">{kit.description}</p>
                  <ul className="kit-card__list">
                    {kit.itemsIncluded.map((line) => (
                      <li key={line}>&bull; {line}</li>
                    ))}
                  </ul>
                  <div className="kit-card__pricing">
                    <span className="kit-card__price">{formatBRL(kit.price)}</span>
                    <span className="kit-card__saving">
                      Avulsos {formatBRL(kit.separatePrice)} &middot; Economia de {formatBRL(saving)}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn--full"
                    onClick={() =>
                      addItem(
                        {
                          id: kit.id,
                          name: kit.name,
                          subtitle: kit.subtitle,
                          universe: 'duo',
                          price: kit.price,
                          image: kit.image,
                        },
                        true
                      )
                    }
                  >
                    Adicionar {kit.name}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
