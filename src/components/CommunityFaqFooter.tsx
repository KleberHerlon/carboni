import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/catalog';
import { AdaptiveEmblem } from './CarboniEmblem';
import './CommunityFaqFooter.css';

export const TestimonialsSection: React.FC = () => (
  <section className="section section--bordered">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">Caderno de Impressões</span>
        <h2 className="heading-lg">Rituais em primeira pessoa</h2>
        <p className="lead">
          Relatos ilustrativos de como cada coleção acompanha momentos reais do dia e da noite.
        </p>
        <div className="alchemical-divider" aria-hidden="true">
          <span>&#10022;</span>
        </div>
      </div>

      <div className="testimonials-grid">
        {TESTIMONIALS.map((item) => (
          <article key={item.author} className="testimonial-card">
            <p className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>
            <footer className="testimonial-card__footer">
              <span className="testimonial-card__author">
                {item.author} &middot; {item.city}
              </span>
              <span className="testimonial-card__meta">{item.universe}</span>
              <span className="testimonial-card__tag">Depoimento ilustrativo</span>
            </footer>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const SampleCaptureSection: React.FC = () => {
  const { showToast } = useCart();
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) return;
    setSubmittedEmail(cleaned);
    setEmail('');
    showToast('Convite registrado: cupom ALQUIMIA10 liberado para demonstração.');
  };

  return (
    <section id="sobre" className="section section--bordered">
      <div className="container">
        <div className="sample-box">
          <span className="eyebrow">Sobre Nós &middot; Amostra &amp; Convite</span>
          <h2 className="heading-lg">Receba uma amostra da coleção oposta</h2>
          <p className="prose-muted">
            No primeiro pedido pelo ateliê, enviamos uma fita olfativa ou miniatura da coleção contrária à escolhida — para que quem começa na Luz conheça as Trevas, e vice-versa.
          </p>

          <form className="sample-form" onSubmit={handleSubmit}>
            <label htmlFor="sample-email" className="sr-only">
              Seu e-mail para amostra e cupom
            </label>
            <input
              id="sample-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="sample-input"
            />
            <button type="submit" className="btn btn--primary">
              Solicitar Cupom
            </button>
          </form>

          {submittedEmail ? (
            <p className="sample-status" role="status">
              Registro demonstrativo confirmado para {submittedEmail}. Código ilustrativo: <strong>ALQUIMIA10</strong>.
            </p>
          ) : (
            <p className="sample-footnote">
              Sem envios automáticos frequentes &middot; Apenas lançamentos de lotes numerados.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section section--bordered">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Esclarecimentos</span>
          <h2 className="heading-lg">Perguntas Frequentes</h2>
          <div className="alchemical-divider" aria-hidden="true">
            <span>&#10022;</span>
          </div>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span className="faq-symbol" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <div className="faq-panel">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-brand__head">
            <AdaptiveEmblem size={48} />
            <div>
              <span className="footer-brand__title">CARBONI</span>
              <span className="footer-brand__sub">Alquimia Aromática</span>
            </div>
          </div>
          <p className="footer-brand__copy">
            Casa artesanal de velas em blend vegetal e sabonetes curados a frio. Do carvão ao diamante, da matéria bruta à claridade.
          </p>
        </div>

        <div className="footer-col">
          <h3>Navegação</h3>
          <ul className="footer-links">
            <li>
              <a href="#colecoes">Coleções Luz &amp; Trevas</a>
            </li>
            <li>
              <a href="#caixa-ritual">Caixa Ritual Trevas</a>
            </li>
            <li>
              <a href="#kits">Kits Duos</a>
            </li>
            <li>
              <a href="#quiz">Quiz Olfativo</a>
            </li>
            <li>
              <a href="#historia">História &amp; Variações</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Ateliê &amp; Contato</h3>
          <ul className="footer-links">
            <li>atelie@carbonialquimia.com.br</li>
            <li>Seg. a Sex. &middot; 10h às 18h</li>
            <li>Lotes numerados sob demanda</li>
            <li>Frete grátis a partir de R$ 220,00</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Uso Seguro das Velas</h3>
          <p className="footer-safety">
            Apare o pavio para 5 mm antes de cada uso. Queime sobre base estável e resistente ao calor, longe de correntes de ar, cortinas, crianças e animais. Nunca deixe uma vela acesa sem supervisão e não ultrapasse 3h30 contínuas de queima.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; 2026 CARBONI &mdash; Alquimia Aromática &middot; Coleções Luz &amp; Trevas</span>
        <span>Catálogo demonstrativo: preços editáveis e finalização simulada sem pagamento real.</span>
      </div>
    </div>
  </footer>
);
