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
    <div ref={skillRef} className="skill-item" data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex justify-between mb-2">
        <span className="font-medium" data-testid={`skill-name-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
          {skill}
        </span>
        <span className="text-secondary" data-testid={`skill-percentage-${skill.toLowerCase().replace(/\s+/g, '-')}`}>
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="skill-bar bg-secondary h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${animatedPercentage}%` }}
          data-testid={`skill-bar-${skill.toLowerCase().replace(/\s+/g, '-')}`}
        />
      </div>
    </div>
  );
};

export default SkillBar;
