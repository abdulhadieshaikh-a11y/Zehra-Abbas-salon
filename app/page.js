import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Team from '@/components/Team';
import Pricing from '@/components/Pricing';
import Reviews from '@/components/Reviews';
import Appointment from '@/components/Appointment';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <About />
      <Stats />
      <Services />
      <Team />
      <Pricing />
      <Reviews />
      <Appointment />
      <Footer />
    </main>
  );
}
