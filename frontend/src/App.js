import React from 'react';
import Navbar from './components/navbar';
import Hero from './components/hero';
import Features from './components/features';
import TrendingIssues from './components/trending';
import Footer from './components/footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Features />
      <TrendingIssues />
      <Footer />
    </div>
  );
}

export default App;