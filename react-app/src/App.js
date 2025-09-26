import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Feature from './components/Feature';
import Content from './components/Content';
import Integration from './components/Integration';
import Footer from './components/Footer';

function App() {
  return (
    <div className="page-wrapper overflow-hidden">
      <Header />
      <Hero />
      <Feature />
      <Content />
      <Integration />
      <Footer />
    </div>
  );
}

export default App;