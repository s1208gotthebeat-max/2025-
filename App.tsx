import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Works } from './components/Works';
import { Recruit } from './components/Recruit';
import { History } from './components/History';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-50 min-h-screen flex flex-col font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Works />
        <Recruit />
        <History />
      </main>
      <Footer />
    </div>
  );
};

export default App;