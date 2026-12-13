import React from 'react';
import { useCart } from '../context/CartContext';
import { SIGNATURE_BOX, formatBRL } from '../data/catalog';
import './SignatureBoxSection.css';

export const SignatureBoxSection: React.FC = () => {
  const { addItem } = useCart();

  const handleAddBox = () => {
    addItem(
      {
        id: SIGNATURE_BOX.id,
        name: SIGNATURE_BOX.name,
        subtitle: 'Edição numerada · 3 peças + cartão lacrado',
        universe: 'trevas',
        price: SIGNATURE_BOX.price,
        image: SIGNATURE_BOX.imagePrimary,
      },
      true
    );
  };

  return (
    <section id="caixa-ritual" className="section section--bordered">
      <div className="container signature-grid">
        <div className="signature-gallery">
          <div className="signature-frame signature-frame--main">
            <img src={SIGNATURE_BOX.imagePrimary} alt={SIGNATURE_BOX.altPrimary} loading="lazy" />
          </div>
          <div className="signature-frame signature-frame--detail">
            <img src={SIGNATURE_BOX.imageAltar} alt={SIGNATURE_BOX.altAltar} loading="lazy" />
            <p className="signature-detail-caption">
              <strong>Guardiã da Noite em altar de pedra</strong>
              Vela escultural em cera preta acompanhada por tigela de mármore com gravação Carboni para queima segura sobre areia mineral.
            </p>
          </div>
        </div>

        <div className="signature-body">
          <div>
            <span className="eyebrow">{SIGNATURE_BOX.eyebrow}</span>
            <h2 className="heading-xl">{SIGNATURE_BOX.name}</h2>
            <p className="prose-muted">{SIGNATURE_BOX.subtitle}</p>
          </div>

          <ul className="signature-contents">
            {SIGNATURE_BOX.contents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="signature-proofs" aria-label="Diferenciais artesanais">
            {SIGNATURE_BOX.proofs.map((proof) => (
              <span key={proof}>{proof}</span>
            ))}
          </div>

          <div className="signature-pricing">
            <span className="signature-price">{formatBRL(SIGNATURE_BOX.price)}</span>
            <span className="signature-compare">
              Peças avulsas: {formatBRL(SIGNATURE_BOX.referenceValue)}
            </span>
            <span className="signature-installment">
              ou 3× de {formatBRL(SIGNATURE_BOX.price / 3)} sem juros · Frete grátis automático
            </span>
          </div>

          <div className="signature-actions">
            <button type="button" className="btn btn--primary" onClick={handleAddBox}>
              Adicionar Caixa Ritual Trevas
            </button>
            <a href="#kits" className="signature-link">
              Comparar com os Kits Duos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
