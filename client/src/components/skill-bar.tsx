import { useState, useEffect, useRef } from "react";

interface SkillBarProps {
  skill: string;
  percentage: number;
}

const SkillBar = ({ skill, percentage }: SkillBarProps) => {
  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const skillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          // Animate the skill bar
          setTimeout(() => {
            setAnimatedPercentage(percentage);
          }, 200);
        }
      },
      { threshold: 0.5 }
    );

    if (skillRef.current) {
      observer.observe(skillRef.current);
    }

    return () => {
      if (skillRef.current) {
        observer.unobserve(skillRef.current);
      }
    };
  }, [percentage, isVisible]);

  return (
    <div ref={skillRef} className="skill-item hover-lift" data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex justify-between mb-2">
        <span className="font-medium" data-testid={`skill-name-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
          {skill}
        </span>
        <span className="text-secondary animate-pulse-gentle" data-testid={`skill-percentage-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
        <div
          className="skill-bar bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out animate-shimmer"
          style={{ width: `${animatedPercentage}%` }}
          data-testid={`skill-bar-${skill.toLowerCase().replace(/\s+/g, '-')}`}
        />
      </div>
    </div>
  );
};

export default SkillBar;
