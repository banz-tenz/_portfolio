import { useEffect, useState } from 'react';

interface SkillCardProps {
  skill: {
    name: string;
    level: number;
    color: string;
  };
  index: number;
  isVisible: boolean;
}

export default function SkillCard({ skill, index, isVisible }: SkillCardProps) {
  const [displayLevel, setDisplayLevel] = useState(0);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          setDisplayLevel((prev) => {
            if (prev >= skill.level) {
              clearInterval(interval);
              return skill.level;
            }
            return prev + 1;
          });
        }, 15);
        return () => clearInterval(interval);
      }, index * 100);
      return () => clearTimeout(timer);
    }
  }, [isVisible, skill.level, index]);

  return (
    <div
      className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-105 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold text-lg">{skill.name}</h3>
        <span className="text-blue-500 font-bold text-xl">{displayLevel}%</span>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out rounded-full relative`}
          style={{ width: `${displayLevel}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
}
