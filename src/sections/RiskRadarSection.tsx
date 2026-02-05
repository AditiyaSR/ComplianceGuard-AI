import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const riskSegments = [
  { label: 'Data Privacy', value: 25, color: '#22D3EE' },
  { label: 'Model Risk', value: 20, color: '#F59E0B' },
  { label: 'Documentation', value: 15, color: '#2DD4A0' },
  { label: 'Human Oversight', value: 20, color: '#22D3EE' },
  { label: 'Transparency', value: 20, color: '#A9B3C2' },
];

export default function RiskRadarSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState(72);

  // Score animation
  useEffect(() => {
    const interval = setInterval(() => {
      setScore(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const newScore = prev + change;
        return Math.max(68, Math.min(76, newScore));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0%-30%)
      scrollTl.fromTo(chartRef.current,
        { scale: 0.25, opacity: 0, rotate: -25 },
        { scale: 1, opacity: 1, rotate: 0, ease: 'none' },
        0
      );

      scrollTl.fromTo(labelRef.current,
        { y: '3vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      scrollTl.fromTo(captionRef.current,
        { y: '4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.2
      );

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(chartRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.92, opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(captionRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.8
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Calculate SVG paths for donut segments
  const calculateSegmentPath = (startAngle: number, endAngle: number, innerR: number, outerR: number) => {
    const startRad = (startAngle - 90) * Math.PI / 180;
    const endRad = (endAngle - 90) * Math.PI / 180;
    
    const x1 = 50 + outerR * Math.cos(startRad);
    const y1 = 50 + outerR * Math.sin(startRad);
    const x2 = 50 + outerR * Math.cos(endRad);
    const y2 = 50 + outerR * Math.sin(endRad);
    const x3 = 50 + innerR * Math.cos(endRad);
    const y3 = 50 + innerR * Math.sin(endRad);
    const x4 = 50 + innerR * Math.cos(startRad);
    const y4 = 50 + innerR * Math.sin(startRad);
    
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    
    return `M ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 ${largeArc} 0 ${x4} ${y4} Z`;
  };

  let currentAngle = 0;

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-navy-primary z-50"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      {/* Top Label */}
      <div 
        ref={labelRef}
        className="absolute left-[9vw] top-[18vh]"
      >
        <span className="text-micro text-cyan">RISK BREAKDOWN</span>
      </div>

      {/* Circular Chart (center) */}
      <div 
        ref={chartRef}
        className="absolute left-1/2 top-[54vh] -translate-x-1/2 -translate-y-1/2"
        style={{ width: 'min(62vh, 50vw)', height: 'min(62vh, 50vw)' }}
      >
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-borderSubtle/30" />
        
        {/* Rotating container */}
        <div className="absolute inset-0 animate-radar" style={{ animationDuration: '24s' }}>
          {/* SVG Donut Chart */}
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            {riskSegments.map((segment, index) => {
              const angle = (segment.value / 100) * 360;
              const startAngle = currentAngle;
              const endAngle = currentAngle + angle;
              currentAngle += angle;
              
              return (
                <path
                  key={index}
                  d={calculateSegmentPath(startAngle, endAngle, 25, 45)}
                  fill={segment.color}
                  opacity={0.8}
                  className="hover:opacity-100 transition-opacity"
                />
              );
            })}
          </svg>
        </div>

        {/* Center hole with label */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[36%] h-[36%] bg-navy-primary rounded-full flex flex-col items-center justify-center border border-borderSubtle/50">
          <span className="text-micro text-textSecondary mb-1">TOTAL RISK</span>
          <span className="font-heading text-4xl lg:text-5xl font-bold text-textPrimary">{score}</span>
        </div>

        {/* Decorative dots */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan rounded-full" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-amber rounded-full" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-success rounded-full" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-cyan/60 rounded-full" />
      </div>

      {/* Bottom Caption */}
      <div 
        ref={captionRef}
        className="absolute left-1/2 top-[88vh] -translate-x-1/2 text-center"
      >
        <p className="text-textSecondary mb-4">See exactly where risk lives—then fix it.</p>
        <Button className="btn-secondary">
          Explore risk features
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </section>
  );
}
