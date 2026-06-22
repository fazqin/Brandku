
export const FEATURES = [
       {
       title: "Random Match",
       desc: "Get matched with random students for collaborative learning and networking."
       },
       {
       title: "Academic Match",
       desc: "Find study partners based on academic interests and goals."
       },
       {
       title: "University Network",
       desc: "Connect with random students from different universities with the same topics."
       },
       {
       title: "Global Collaboration",
       desc: "Connect with random students from different universities with the same topics."
       },
       {
       title: "Cross-Campus Discussion",
       desc: "Connect with random students from different universities with the same topics."
       },
       {
       title: "Peer Learning",
       desc: "Connect with random students from different universities with the same topics."
       }
       ];

export function HeroCard(){
       return(
              <section className="py-2 grid grid-cols-1 md:grid-cols-3 gap-y-8 gap-x-5 max-w-4xl mx-auto px-6 justify-items-center pb-20">
                     {FEATURES.map((feature, index) => (
                     <div 
                            key={index} 
                            className="max-w-xs backdrop-blur-xl bg-[#93B1B5]/30 border border-white/20 rounded-2xl p-8 opacity-60 transform transition-all duration-300 hover:opacity-100 hover:-translate-y-2 hover:bg-[#93B1B5] hover:shadow-xl hover:shadow-black/35 group cursor-pointer"
                     >
                            <h4 className="text-xl font-Poppins font-bold mb-2">{feature.title}</h4>
                            <p className="text-sm leading-relaxed">{feature.desc}</p>
                     </div>
                     ))}
              </section>
       )}

