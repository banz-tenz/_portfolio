import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import SkillCard from './SkillCard';

export default function Skills() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const skills = [
    { name: 'HTML5', level: 95, color: 'from-orange-500 to-orange-600' },
    { name: 'CSS3', level: 90, color: 'from-blue-500 to-blue-600' },
    { name: 'JavaScript', level: 88, color: 'from-yellow-500 to-yellow-600' },
    { name: 'React', level: 85, color: 'from-cyan-500 to-cyan-600' },
    { name: 'TypeScript', level: 82, color: 'from-blue-600 to-blue-700' },
    { name: 'Python', level: 80, color: 'from-blue-400 to-blue-500' },
    { name: 'Flask', level: 75, color: 'from-green-500 to-green-600' },
    { name: 'Tailwind CSS', level: 92, color: 'from-teal-500 to-teal-600' },
    { name: 'Node.js', level: 78, color: 'from-green-600 to-green-700' },
    { name: 'Git & GitHub', level: 85, color: 'from-gray-600 to-gray-700' },
    { name: 'SQL', level: 80, color: 'from-purple-500 to-purple-600' },
    { name: 'Responsive Design', level: 93, color: 'from-pink-500 to-pink-600' },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-blue-500">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive set of technical skills honed through years of practice and
            real-world projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
