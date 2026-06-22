import React from 'react';
import { Marquee } from './components/Marquee';
import Header from './components/Header';
import Herosection from './components/Herosection';
import {HeroCard} from './components/HeroCard';
import Footer from './components/Footer';




export default function App() {
  return (
    <div className="text-[#0B2E33] min-h-screen relative">
      
      {/* HEADER & NAVBAR */}
      <Header />
       
      <main>
      <Herosection />

        {/* MARQUEE */}
        <Marquee />

        {/* Section Why Selasar */}
        <section>
          <div className="py-20 text-center">
            <h3 className="text-[30px] font-Poppins font-bold mb-2">Why Selasar?</h3>
            <p className="text-sm font-medium px-4 max-w-2xl mx-auto">All student can make a collaboration with other student among universities in a whole world without any barriers</p>
          </div>
        </section>

        <HeroCard />
        
      </main>
      <Footer />
    </div>
  );
}


