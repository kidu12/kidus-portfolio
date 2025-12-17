import { RevealOnScroll } from "./RevealOnScroll"

export const Home = () => {
    return (
    <section id="home"
     className="min-h-screen flex items-center justify-center relative"
     >
      <RevealOnScroll>
      <div className="text-center z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent leading-right">
            Hi, i'm kidus tech
        </h1>

        <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
          based on this statement of purpose or motivation letter prepare it for me 
          my name kidus asfawoesen assefa i gradutaed bachlors degree from arba minch university 
          department of software engineering and my thesis is online report submission system for 
          public service provider and users it mainly focues on minimizing the time and effort of 
          the the man power when one service user faces any issues it can report immediatly to the 
          service provider at any time and my internship is at ethiopian electric power head office
          and i made employee management system for the company.
        </p>
        <div className="flex  justify-center space-x-4">
          <a href="#projects" 
          className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative
             overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]">
            View Projects
          </a>
          <a href="#contact"
           className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200
            hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-blue-500/10">
            Contact Me
          </a>

        </div>
      </div>
      </RevealOnScroll>
    </section>
    )
}