import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { SIGNATURE_BOXES, type Universe, formatBRL } from '../data/catalog';
import './SignatureBoxSection.css';

export const SignatureBoxSection: React.FC = () => {
  const { mode } = useTheme();
  const { addItem } = useCart();
  const [selectedBox, setSelectedBox] = useState<Universe>('trevas');

  useEffect(() => {
    if (mode === 'luz') setSelectedBox('luz');
    else if (mode === 'trevas') setSelectedBox('trevas');
  }, [mode]);

  const box = SIGNATURE_BOXES[selectedBox];

  const handleAddBox = () => {
    addItem(
      {
        id: box.id,
        name: box.name,
        subtitle: 'Edição numerada · 3 peças + cartão lacrado',
        universe: box.universe,
        price: box.price,
        image: box.imagePrimary,
      },
      true
    );
  };

  return (
    <section id="caixa-ritual" className="section section--bordered">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Edições de Assinatura</span>
          <h2 className="heading-lg">Caixas Rituais Luz &amp; Trevas</h2>
          <p className="lead">
            Escolha entre o recolhimento mineral da noite ou a claridade solar da manhã — cada caixa reúne vela escultural, vela aromática em vidro, sabonete carimbado e cartão lacrado.
          </p>
          <div className="alchemical-divider" aria-hidden="true">
            <span>&#10022;</span>
          </div>
        </div>

        <div className="signature-tabs" role="group" aria-label="Escolher Caixa Ritual">
          {(['luz', 'trevas'] as const).map((key) => {
            const item = SIGNATURE_BOXES[key];
            return (
              <button
                key={key}
                type="button"
                className="signature-tab"
                aria-pressed={selectedBox === key}
                onClick={() => setSelectedBox(key)}
              >
                <img src={item.imagePrimary} alt="" className="signature-tab__thumb" />
                <span>
                  <span className="signature-tab__eyebrow">
                    {key === 'luz' ? 'Albedo · Manhã' : 'Nigredo · Noite'}
                  </span>
                  <span className="signature-tab__title">{item.name}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="signature-grid">
          <div className="signature-gallery">
            <div className="signature-frame signature-frame--main">
              <img src={box.imagePrimary} alt={box.altPrimary} loading="lazy" />
            </div>
            <div className="signature-frame signature-frame--detail">
              <img src={box.imageAltar} alt={box.altAltar} loading="lazy" />
              <p className="signature-detail-caption">
                <strong>{box.altarTitle}</strong>
                {box.altarDesc}
              </p>
            </div>
          </div>

          <div className="signature-body">
            <div>
              <span className="eyebrow">{box.eyebrow}</span>
              <h3 className="heading-xl">{box.name}</h3>
              <p className="prose-muted">{box.subtitle}</p>
            </div>

            <ul className="signature-contents">
              {box.contents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="signature-proofs" aria-label="Diferenciais artesanais">
              {box.proofs.map((proof) => (
                <span key={proof}>{proof}</span>
              ))}
            </div>

            <div className="signature-pricing">
              <span className="signature-price">{formatBRL(box.price)}</span>
              <span className="signature-compare">
                Peças avulsas: {formatBRL(box.referenceValue)}
              </span>
              <span className="signature-installment">
                ou 3× de {formatBRL(box.price / 3)} sem juros · Frete grátis automático
              </span>
            </div>

            <div className="signature-actions">
              <button type="button" className="btn btn--primary" onClick={handleAddBox}>
                Adicionar {box.name}
              </button>
              <a href="#kits" className="signature-link">
                Comparar com os Kits Duos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
