import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import BookBadge from '@/components/BookBadge';
import Introduction from '@/components/Introduction';
import Reviews from '@/components/Reviews';
import Appointment from '@/components/Appointment';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <Services />
      <BookBadge />
      <Introduction />
      <Reviews />
      <Appointment />
      <Footer />
    </main>
  );
}
