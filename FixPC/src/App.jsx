import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import Calculator from './components/Calculator.jsx';
import Portfolio from './components/Portfolio.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Hero />
        <Stats />
        <Services />
        <Calculator />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
