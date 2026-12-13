import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { HeroTwilight } from './components/HeroTwilight';
import { QuizSection } from './components/QuizSection';
import { SignatureBoxSection } from './components/SignatureBoxSection';
import { CollectionsSection } from './components/CollectionsSection';
import { KitsDuosSection } from './components/KitsDuosSection';
import { RitualsSection, ScienceSection } from './components/RitualsAndScienceSection';
import { HistorySection, VariationsSection } from './components/HistoryAndVariationsSection';
import {
  TestimonialsSection,
  SampleCaptureSection,
  FaqSection,
  Footer,
} from './components/CommunityFaqFooter';
import { CartDrawer } from './components/CartDrawer';
import { AccountModal, Toast } from './components/AccountModal';

export const App: React.FC = () => {
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <ThemeProvider>
      <CartProvider>
        <Header onOpenAccount={() => setAccountOpen(true)} />
        <main>
          <HeroTwilight />
          <QuizSection />
          <SignatureBoxSection />
          <CollectionsSection />
          <KitsDuosSection />
          <RitualsSection />
          <ScienceSection />
          <HistorySection />
          <VariationsSection />
          <TestimonialsSection />
          <SampleCaptureSection />
          <FaqSection />
        </main>
        <Footer />
        <CartDrawer />
        <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
        <Toast />
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
