import { useCountUp } from '../hooks/useAnimations';
import './Stats.css';

function StatItem({ value, suffix, label, desc, decimalsDivisor = 1 }) {
  const [ref, count] = useCountUp(value, 2000, true);
  
  // Format the number count
  const formattedCount = decimalsDivisor > 1 
    ? (count / decimalsDivisor).toFixed(1) 
    : count;

  return (
    <div ref={ref} className="stats__item">
      <div className="stats__number">
        {formattedCount}
        <span className="stats__suffix">{suffix}</span>
      </div>
      <div className="stats__label">{label}</div>
      <div className="stats__desc">{desc}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats" id="stats">
      {/* Background radial highlight */}
      <div className="stats__bg-glow" aria-hidden="true" />
      
      <div className="section-inner">
        <div className="stats__grid">
          <StatItem 
            value={500} 
            suffix="+" 
            label="Institutions" 
            desc="Schools, colleges, and academies globally." 
          />
          <StatItem 
            value={12} 
            suffix="M+" 
            label="Active Students" 
            desc="Students logging in daily." 
            decimalsDivisor={10} // Will show 1.2M+
          />
          <StatItem 
            value={25} 
            suffix="M+" 
            label="Exams Built & Graded" 
            desc="Academic milestones secured." 
          />
          <StatItem 
            value={999} 
            suffix="%" 
            label="Platform Uptime" 
            desc="Highly redundant servers." 
            decimalsDivisor={10} // Will show 99.9%
          />
        </div>
      </div>
    </section>
  );
}
