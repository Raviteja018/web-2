import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Focus from './components/Focus';
import Services from './components/Services';
import Stats from './components/Stats';
import Brands from './components/Brands';
import Clients from './components/Clients';
import BankingPartners from './components/BankingPartners';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import FloatingActionButtons from './components/FloatingActionButtons';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden bg-[#0B1120]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Focus />
        <Services />
        <Stats />
        <Brands />
        <Clients />
        <BankingPartners />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <FloatingActionButtons />
    </div>
  );
}

export default App;
