
import { useState } from 'react';

export default function Header() {

       const [isMenuOpen, setIsMenuOpen] = useState(false);

       return (
              <>
              <header className="relative flex top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/20 border-b border-white/10 px-8 py-4 flex justify-between items-center">
                     <img className="rounded-xl" src="/Logo_Selasar.png" alt="selasar" width="50" />
                     <nav className="hidden md:flex space-x-4 font-Poppins font-semibold">
                     <a href="#" className="hover:text-white transition-colors">Home</a>
                     <a href="#" className="hover:text-white transition-colors">About me</a>
                     <a href="#" className="hover:text-white transition-colors">Contact</a>
                     </nav>
                    
                     <button
                            className="md:hidden text-2xl"
                            onClick={ () => setIsMenuOpen(prev => !prev)} >
                                   {isMenuOpen ? 'X': '☰'}
                     </button>

                    
              </header>
 {isMenuOpen && (
                            <nav className="md:hidden w-full backdrop-blur-md bg-white/20 border-b border-white/10 flex flex-col justify-center items-center">
                                   <a href="#" className="hover:text-white transition-colors">Home</a>
                                   <a href="#" className="hover:text-white transition-colors">About me</a>
                                   <a href="#" className="hover:text-white transition-colors">Contact</a>
                            </nav>
                     )} 
              </>
       )
}