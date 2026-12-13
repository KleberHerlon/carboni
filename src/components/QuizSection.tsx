import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { KITS_DUOS, PRODUCTS, QUIZ_QUESTIONS, formatBRL } from '../data/catalog';
import './QuizSection.css';

type QuizScores = { luz: number; trevas: number; duo: number };

export const QuizSection: React.FC = () => {
  const { setMode, setCollectionFilter } = useTheme();
  const { addItem } = useCart();

  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<QuizScores>({ luz: 0, trevas: 0, duo: 0 });
  const [finished, setFinished] = useState(false);

  const handleSelect = (optScores: QuizScores) => {
    const next: QuizScores = {
      luz: scores.luz + optScores.luz,
      trevas: scores.trevas + optScores.trevas,
      duo: scores.duo + optScores.duo,
    };
    setScores(next);
    if (step + 1 < QUIZ_QUESTIONS.length) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setScores({ luz: 0, trevas: 0, duo: 0 });
    setFinished(false);
  };

  const getRecommendation = () => {
    if (scores.duo >= scores.luz && scores.duo >= scores.trevas) {
      const kit = KITS_DUOS[0];
      return {
        eyebrow: 'Recomendação · Equilíbrio em Contraste',
        title: 'Kit Duo Eclipse',
        description:
          'Seu momento pede alternância consciente entre claridade e recolhimento: a Vela Alvorada abre a manhã e a Vela Mirra Negra encerra a noite.',
        actionLabel: `Adicionar Duo Eclipse (${formatBRL(kit.price)})`,
        onAdd: () =>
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
          ),
        onExplore: () => {
          setMode('crepusculo', true);
          document.getElementById('kits')?.scrollIntoView({ behavior: 'smooth' });
        },
        exploreLabel: 'Ver os Kits Duos',
      };
    }

    if (scores.luz >= scores.trevas) {
      const product = PRODUCTS[0];
      return {
        eyebrow: 'Recomendação · Universo Luz (Albedo)',
        title: 'Coleção Luz · Vela Alvorada',
        description:
          'Sua escolha aponta para amplitude, ar fresco e claridade: notas de bergamota, brisa marinha e camomila para acompanhar as primeiras horas.',
        actionLabel: `Adicionar Vela Alvorada (${formatBRL(product.price)})`,
        onAdd: () =>
          addItem(
            {
              id: product.id,
              name: product.name,
              subtitle: `${product.code} · ${product.spec}`,
              universe: 'luz',
              price: product.price,
              image: product.image,
            },
            true
          ),
        onExplore: () => {
          setMode('luz', true);
          setCollectionFilter('luz');
          document.getElementById('colecoes')?.scrollIntoView({ behavior: 'smooth' });
        },
        exploreLabel: 'Explorar Universo Luz',
      };
    }

    const product = PRODUCTS[4];
    return {
      eyebrow: 'Recomendação · Universo Trevas (Nigredo)',
      title: 'Coleção Trevas · Vela Mirra Negra',
      description:
        'Sua leitura pede profundidade, luz baixa e densidade resinosa: mirra, olíbano e cedro carbonizado para recolher o ritmo da noite.',
      actionLabel: `Adicionar Mirra Negra (${formatBRL(product.price)})`,
      onAdd: () =>
        addItem(
          {
            id: product.id,
            name: product.name,
            subtitle: `${product.code} · ${product.spec}`,
            universe: 'trevas',
            price: product.price,
            image: product.image,
          },
          true
        ),
      onExplore: () => {
        setMode('trevas', true);
        setCollectionFilter('trevas');
        document.getElementById('colecoes')?.scrollIntoView({ behavior: 'smooth' });
      },
      exploreLabel: 'Explorar Universo Trevas',
    };
  };

  const currentQ = QUIZ_QUESTIONS[step];
  const rec = finished ? getRecommendation() : null;

  return (
    <section id="quiz" className="section section--bordered">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Orientação Olfativa</span>
          <h2 className="heading-lg">Qual caminho combina com o seu momento?</h2>
          <p className="lead">
            Três perguntas breves sobre horário, atmosfera e preferência aromática — sem rótulos rígidos.
          </p>
          <div className="alchemical-divider" aria-hidden="true">
            <span>&#10022;</span>
          </div>
        </div>

        <div className="quiz-card">
          {!finished ? (
            <>
              <div className="quiz-progress">
                <span>
                  Pergunta {step + 1} de {QUIZ_QUESTIONS.length}
                </span>
                <span>Luz &middot; Crepúsculo &middot; Trevas</span>
              </div>
              <h3 className="quiz-question">{currentQ.prompt}</h3>
              <div className="quiz-options">
                {currentQ.options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className="quiz-option"
                    onClick={() => handleSelect(opt.scores)}
                  >
                    <span className="quiz-option__label">{opt.label}</span>
                    <span className="quiz-option__detail">{opt.detail}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            rec && (
              <div className="quiz-result">
                <span className="eyebrow">{rec.eyebrow}</span>
                <h3 className="quiz-result__title">{rec.title}</h3>
                <p className="quiz-result__desc">{rec.description}</p>
                <div className="quiz-result__actions">
                  <button type="button" className="btn btn--primary" onClick={rec.onAdd}>
                    {rec.actionLabel}
                  </button>
                  <button type="button" className="btn" onClick={rec.onExplore}>
                    {rec.exploreLabel}
                  </button>
                </div>
                <button type="button" className="quiz-reset" onClick={resetQuiz}>
                  Refazer questionário
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
