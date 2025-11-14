import { ArrowRight, Briefcase } from 'lucide-react';
import OrbitingLogos from './OrbitingLogos';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6 animate-slide-in-left">
          <div className="text-blue-500 text-lg font-semibold">Welcome to my portfolio</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            Hi, I'm <span className="text-blue-500">Sothin KE</span>
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-300">
            Web Developer
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
            A passionate web developer specializing in creating modern, responsive, and
            user-friendly web applications. I transform ideas into elegant digital solutions
            using the latest technologies.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg shadow-blue-500/50"
            >
              <Briefcase size={20} />
              Hire Me
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-transparent border-2 border-blue-500 text-blue-500 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              See My Work
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center animate-slide-in-right">
          <OrbitingLogos />
        </div>
      </div>
    </section>
  );
}
