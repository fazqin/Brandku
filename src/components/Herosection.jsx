import { useState } from "react"

export default function Herosection() {
       return(
<section className="m-4 text-center py-12">
          <h1 className="text-[50px] font-Poppins font-bold leading-tight">Matchmaking with random student</h1>
          <p className="text-sm font-medium pb-8 max-w-xl mx-auto">Platform all in one for the future student college with collaboration among universities</p>
          <button className="bg-[#4F7C82] hover:bg-[#0B2E33] text-white font-semibold px-6 py-3 rounded-full shadow-md shadow-[#0B2E33]/10 transition-colors duration-300">
            Start Matching
          </button>
        </section>
)}