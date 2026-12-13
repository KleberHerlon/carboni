import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD, formatBRL } from '../data/catalog';
import './CartDrawer.css';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    subtotal,
    shippingCost,
    remainingForFreeShipping,
    total,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [simulatedOrderDone, setSimulatedOrderDone] = useState(false);

  useEffect(() => {
    if (!isOpen) setSimulatedOrderDone(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleSimulatedCheckout = () => {
    setSimulatedOrderDone(true);
    clearCart();
  };

  return (
    <div className="drawer-backdrop" onClick={closeCart} role="presentation">
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Seu carrinho Carboni"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-header">
          <h2 className="drawer-title">Seu Ritual ({items.reduce((s, i) => s + i.quantity, 0)})</h2>
          <button type="button" className="drawer-close" onClick={closeCart} aria-label="Fechar carrinho">
            &times;
          </button>
        </div>

        <div className="shipping-meter">
          <p className="shipping-meter__text">
            {subtotal === 0
              ? `Frete grátis a partir de ${formatBRL(FREE_SHIPPING_THRESHOLD)}.`
              : remainingForFreeShipping > 0
                ? `Faltam ${formatBRL(remainingForFreeShipping)} para o frete grátis.`
                : 'Frete grátis conquistado neste pedido.'}
          </p>
          <div className="shipping-meter__bar" aria-hidden="true">
            <div className="shipping-meter__fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="drawer-items">
          {simulatedOrderDone ? (
            <div className="checkout-confirm" role="status">
              <strong>Pedido simulado registrado.</strong>
              <p style={{ margin: '0.5rem 0 0' }}>
                Esta loja-conceito não realiza cobrança real. Nenhuma transação financeira foi efetuada; quando desejar integrar um checkout real, os itens e preços em R$ estão prontos.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="drawer-empty">
              <p>Sua seleção ainda está vazia.</p>
              <button type="button" className="btn btn--sm" onClick={closeCart}>
                Explorar Coleções
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item__img" />
                <div className="cart-item__info">
                  <h3 className="cart-item__name">{item.name}</h3>
                  <span className="cart-item__sub">{item.subtitle}</span>
                  <div className="cart-item__controls">
                    <div className="qty-stepper" aria-label={`Quantidade de ${item.name}`}>
                      <button
                        type="button"
                        aria-label={`Diminuir quantidade de ${item.name}`}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        &minus;
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Aumentar quantidade de ${item.name}`}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <span>{formatBRL(item.price * item.quantity)}</span>
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => removeItem(item.id)}
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatBRL(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Frete</span>
              <span>{shippingCost === 0 ? 'Grátis' : formatBRL(shippingCost)}</span>
            </div>
            <div className="summary-row summary-row--total">
              <span>Total</span>
              <span>{formatBRL(total)}</span>
            </div>
            <button type="button" className="btn btn--primary btn--full" onClick={handleSimulatedCheckout}>
              Finalizar Pedido (Simulação)
            </button>
            <p className="sim-notice">
              Finalização simulada para demonstração &bull; Seus itens permanecem salvos ao alternar entre Luz, Crepúsculo e Trevas.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
