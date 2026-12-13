import React from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { PRODUCTS, formatBRL } from '../data/catalog';
import './CollectionsSection.css';

const FILTERS: { id: 'todos' | 'luz' | 'trevas'; label: string }[] = [
  { id: 'todos', label: 'Todos (8)' },
  { id: 'luz', label: 'Luz (4)' },
  { id: 'trevas', label: 'Trevas (4)' },
];

export const CollectionsSection: React.FC = () => {
  const { collectionFilter, setCollectionFilter } = useTheme();
  const { addItem } = useCart();

  const visibleProducts =
    collectionFilter === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.universe === collectionFilter);

  return (
    <section id="colecoes" className="section section--bordered">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Coleções Luz &amp; Trevas</span>
          <h2 className="heading-lg">Matéria, chama e memória</h2>
          <p className="lead">
            Oito criações artesanais entre velas em cera vegetal e sabonetes curados a frio, cada qual com o selo Carboni gravado na própria peça.
          </p>
          <div className="alchemical-divider" aria-hidden="true">
            <span>&#10022;</span>
          </div>
        </div>

        <div className="collection-filters" role="group" aria-label="Filtrar coleção por universo">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="filter-btn"
              aria-pressed={collectionFilter === f.id}
              onClick={() => setCollectionFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {visibleProducts.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-card__media">
                <img src={product.image} alt={product.alt} loading="lazy" />
              </div>
              <div className="product-card__body">
                <div className="product-card__meta">
                  <span>{product.universe === 'luz' ? 'Universo Luz' : 'Universo Trevas'}</span>
                  <span>{product.code}</span>
                </div>
                <h3 className="product-card__title">{product.name}</h3>
                <p className="product-card__notes">{product.notes}</p>
                <span className="product-card__spec">{product.spec}</span>
                <div className="product-card__footer">
                  <span className="product-card__price">{formatBRL(product.price)}</span>
                  <button
                    type="button"
                    className="btn btn--sm"
                    onClick={() =>
                      addItem({
                        id: product.id,
                        name: product.name,
                        subtitle: `${product.code} · ${product.spec}`,
                        universe: product.universe,
                        price: product.price,
                        image: product.image,
                      })
                    }
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="collection-note">
          Valores em R$ editáveis para demonstração de catálogo &middot; Pequenos lotes vertidos à mão com blend vegetal.
        </p>
      </div>
    </section>
  );
};
