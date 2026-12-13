import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './CartDrawer.css';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose }) => {
  const { showToast } = useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast(`Acesso demonstrativo registrado para ${name.trim() || email.trim()}.`);
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label="Conta Carboni"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h2 className="drawer-title">Conta Carboni</h2>
          <button type="button" className="drawer-close" onClick={onClose} aria-label="Fechar janela de conta">
            &times;
          </button>
        </div>
        <p className="prose-muted">
          Cadastro demonstrativo de cliente para acompanhar lotes numerados e receber a amostra da coleção oposta.
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.85rem' }}>
          <label className="sr-only" htmlFor="acc-name">
            Nome completo
          </label>
          <input
            id="acc-name"
            type="text"
            placeholder="Seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="sample-input"
          />
          <label className="sr-only" htmlFor="acc-email">
            E-mail
          </label>
          <input
            id="acc-email"
            type="email"
            required
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="sample-input"
          />
          <button type="submit" className="btn btn--primary btn--full">
            Entrar (Demonstração)
          </button>
        </form>
      </div>
    </div>
  );
};

export const Toast: React.FC = () => {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;
  return (
    <div className="toast-banner" role="status" aria-live="polite">
      {toastMessage}
    </div>
  );
};
