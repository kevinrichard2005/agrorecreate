import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MarketTicker from './components/MarketTicker.jsx';
import ServicesGrid from './components/ServicesGrid.jsx';
import StatsTracker from './components/StatsTracker.jsx';
import Testimonials from './components/Testimonials.jsx';
import ResourceHub from './components/ResourceHub.jsx';
import ContactForm from './components/ContactForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarketTicker />
        <ServicesGrid />
        <StatsTracker />
        <Testimonials />
        <ResourceHub />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
