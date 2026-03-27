import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedWork from './components/FeaturedWork';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import TextScroll from './components/TextScroll';
import Clients from './components/Clients';
import Stats from './components/Stats';
import Awards from './components/Awards';
import About from './components/About';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-brand-black min-h-screen text-white selection:bg-brand-red selection:text-white font-mono">
      <div className="crt-overlay pointer-events-none" />
      <div className="fixed top-6 right-6 z-[60] flex items-center gap-2 font-mono text-brand-red text-xs tracking-widest mix-blend-screen">
        <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse shadow-[0_0_8px_#ff003c]" />
        REC // SYS.BROADCAST
      </div>
      <Header />
      <main>
        <Hero />
        <FeaturedWork />
        <Expertise />
        <Experience />
        <TextScroll />
        <Clients />
        <Stats />
        <Awards />
        <About />
      </main>
      <Footer />
    </div>
  );
}
