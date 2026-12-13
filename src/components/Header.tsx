import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import type { ThemeMode } from '../data/catalog';
import { AdaptiveEmblem } from './CarboniEmblem';
import './Header.css';

interface HeaderProps {
  onOpenAccount: () => void;
}

const MODES: { id: ThemeMode; label: string }[] = [
  { id: 'luz', label: 'Luz' },
  { id: 'crepusculo', label: 'Crepúsculo' },
  { id: 'trevas', label: 'Trevas' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenAccount }) => {
  const { mode, setMode } = useTheme();
  const { itemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => setMobileMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-main">
        {/* Desktop Left Navigation */}
        <nav className="header-nav header-nav--desktop" aria-label="Navegação principal esquerda">
          <a href="#colecoes" className="header-link">
            Coleções
          </a>
          <a href="#historia" className="header-link">
            História
          </a>
          <a href="#kits" className="header-link">
            Kits Duos
          </a>
        </nav>

        {/* Mobile Left Hamburger */}
        <div className="header-mobile-left">
          <button
            type="button"
            className="icon-btn"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M3 7h18M3 12h18M3 17h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Center Brand Emblem */}
        <a href="#inicio" className="header-brand" aria-label="CARBONI — Alquimia Aromática, voltar ao início">
          <AdaptiveEmblem size={42} />
          <span className="header-brand__text">
            <span className="header-brand__name">CARBONI</span>
            <span className="header-brand__sub">Alquimia Aromática</span>
          </span>
        </a>

        {/* Desktop Right Navigation */}
        <nav className="header-nav header-nav--right header-nav--desktop" aria-label="Navegação principal direita">
          <a href="#sobre" className="header-link">
            Sobre Nós
          </a>
          <button type="button" className="header-link" onClick={onOpenAccount}>
            Conta
          </button>
          <button type="button" className="cart-btn" onClick={openCart} aria-label={`Abrir carrinho com ${itemCount} itens`}>
            <span>Carrinho</span>
            <span className="cart-btn__count">{itemCount}</span>
          </button>
        </nav>

        {/* Mobile Right Cart */}
        <div className="header-mobile-right">
          <button type="button" className="cart-btn" onClick={openCart} aria-label={`Abrir carrinho com ${itemCount} itens`}>
            <span>Sacola</span>
            <span className="cart-btn__count">{itemCount}</span>
          </button>
        </div>
      </div>

      {/* Thin Strip + Discrete Theme Switcher */}
      <div className="header-subbar">
        <div className="container header-subbar__inner">
          <p className="header-ticker">ESCOLHA O SEU CAMINHO &bull; VELAS E SABONETES ARTESANAIS</p>
          <div className="mode-pills" role="group" aria-label="Seletor de atmosfera">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mode-pill"
                aria-pressed={mode === item.id}
                onClick={() => setMode(item.id, true)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav className="mobile-drawer" aria-label="Menu móvel">
          <a href="#colecoes" onClick={handleNavClick}>
            Coleções
          </a>
          <a href="#historia" onClick={handleNavClick}>
            História
          </a>
          <a href="#kits" onClick={handleNavClick}>
            Kits Duos
          </a>
          <a href="#sobre" onClick={handleNavClick}>
            Sobre Nós
          </a>
          <button
            type="button"
            onClick={() => {
              handleNavClick();
              onOpenAccount();
            }}
          >
            Conta
          </button>
        </nav>
      )}
    </header>
  );
};
