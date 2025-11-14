
import { Code2, Database, Palette, Laptop, Smartphone, Zap } from 'lucide-react';
import profileImg from '../assets/images/profile.jpg';

export default function OrbitingLogos() {
  const technologies = [
    { icon: Code2, name: 'HTML/CSS', color: 'text-orange-500' },
    { icon: Zap, name: 'JavaScript', color: 'text-yellow-500' },
    { icon: Laptop, name: 'React', color: 'text-cyan-500' },
    { icon: Database, name: 'Python', color: 'text-blue-500' },
    { icon: Palette, name: 'Flask', color: 'text-green-500' },
    { icon: Smartphone, name: 'Responsive', color: 'text-purple-500' },
  ];

  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-2 border-blue-500/20 animate-spin-slow"></div>
      <div className="absolute inset-8 rounded-full border-2 border-purple-500/20 animate-spin-reverse"></div>

      <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl shadow-blue-500/50">
        <img
          src={profileImg}
          alt="Developer"
          className="w-full h-full object-cover"
        />
      </div>

      {technologies.map((tech, index) => {
        const angle = (index * 360) / technologies.length;
        const radius = 140;
        const x = Math.cos((angle * Math.PI) / 180) * radius;
        const y = Math.sin((angle * Math.PI) / 180) * radius;

        return (
          <div
            key={tech.name}
            className="absolute animate-orbit"
            style={{
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
              animationDelay: `${index * 0.5}s`,
            }}
          >
            <div
              className={`w-14 h-14 rounded-full bg-gray-800 border-2 border-gray-700 flex items-center justify-center ${tech.color} hover:scale-125 transition-transform duration-300 shadow-lg`}
            >
              <tech.icon size={28} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
