import { Header, Hero, Works, Services, About, Contact, Footer } from '@/components/Sections';
import Reveal from '@/components/Reveal';

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Works />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
