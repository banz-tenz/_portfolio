import { GraduationCap, Briefcase, Award } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function About() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="about" className="py-20 px-6 bg-gray-800 relative">
      <div className="container mx-auto">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-blue-500">Me</span>
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl"></div>
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Professional developer"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>

          <div
            className={`space-y-6 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <h3 className="text-3xl font-bold text-white">
              Passionate Web Developer & Problem Solver
            </h3>
            <p className="text-gray-400 leading-relaxed">
              I'm a dedicated web developer with a strong foundation in modern web technologies
              and a passion for creating seamless user experiences. With expertise in both
              front-end and back-end development, I bring ideas to life through clean code and
              innovative solutions.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My journey in web development started with a curiosity about how things work on
              the internet, and it has evolved into a professional career focused on building
              scalable, responsive, and accessible web applications that make a difference.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500 flex-shrink-0">
                  <Briefcase size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Experience</h4>
                  <p className="text-gray-400">3+ years of professional web development</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500 flex-shrink-0">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Education</h4>
                  <p className="text-gray-400">
                    Bachelor's in Computer Science & Self-taught Developer
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500 flex-shrink-0">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Achievements</h4>
                  <p className="text-gray-400">
                    20+ successful projects delivered to satisfied clients
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
