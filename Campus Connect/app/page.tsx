import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import Discovery from '@/components/discovery';
import HowItWorks from '@/components/how-it-works';
import Features from '@/components/features';
import InterestCTA from '@/components/interest-cta';
import FAQ from '@/components/faq';
import Footer from '@/components/footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Discovery />
        <HowItWorks />
        <Features />
        <InterestCTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}