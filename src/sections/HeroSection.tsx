import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, Clock, Calendar, Shield, FileText, BarChart3, Database, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const tickerItems = [
  { icon: Shield, label: 'Policy Check' },
  { icon: FileText, label: 'Model Card' },
  { icon: BarChart3, label: 'Risk Score' },
  { icon: Database, label: 'Audit Log' },
  { icon: Lock, label: 'Data Map' },
  { icon: Activity, label: 'Compliance' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const radarRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const statusPanelRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  // Load animation (auto-play on mount)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Radar ring scales in
      tl.fromTo(radarRef.current, 
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5 },
        0
      );

      // Text block slides in
      tl.fromTo(textBlockRef.current,
        { x: '-6vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6 },
        0.25
      );

      // Status panel slides in
      tl.fromTo(statusPanelRef.current,
        { x: '6vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6 },
        0.35
      );

      // Ticker slides up
      tl.fromTo(tickerRef.current,
        { y: '3vh', opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.55
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([radarRef.current, textBlockRef.current, statusPanelRef.current, tickerRef.current], {
              opacity: 1, x: 0, y: 0, scale: 1
            });
          }
        }
      });

      // ENTRANCE (0%-30%): Hold visible state (already animated on load)
      // SETTLE (30%-70%): Hold
      
      // EXIT (70%-100%)
      scrollTl.fromTo(radarRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.92, opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(textBlockRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0.15, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(statusPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0.15, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(tickerRef.current,
        { y: 0, opacity: 1 },
        { y: '4vh', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-navy-primary z-10"
    >
      {/* Background effects */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />
      
      {/* Radar Ring (center) */}
      <div 
        ref={radarRef}
        className="absolute left-1/2 top-[54vh] -translate-x-1/2 -translate-y-1/2"
        style={{ width: 'min(62vh, 55vw)', height: 'min(62vh, 55vw)' }}
      >
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-cyan-dim" />
        
        {/* Inner rings */}
        <div className="absolute inset-[15%] rounded-full border border-borderSubtle/50" />
        <div className="absolute inset-[30%] rounded-full border border-borderSubtle/30" />
        <div className="absolute inset-[45%] rounded-full border border-borderSubtle/20" />
        
        {/* Sweep beam */}
        <div className="absolute inset-0 rounded-full radar-sweep" />
        
        {/* Center dot */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-cyan rounded-full node-glow" />
        
        {/* Orbiting nodes */}
        <div className="absolute inset-0 animate-radar">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-cyan rounded-full" />
        </div>
        <div className="absolute inset-0 animate-radar" style={{ animationDelay: '-3.33s' }}>
          <div className="absolute top-[20%] right-[10%] w-1.5 h-1.5 bg-cyan/60 rounded-full" />
        </div>
        <div className="absolute inset-0 animate-radar" style={{ animationDelay: '-6.67s' }}>
          <div className="absolute bottom-[25%] left-[15%] w-2 h-2 bg-cyan/80 rounded-full" />
        </div>
      </div>

      {/* Text Block (left) */}
      <div 
        ref={textBlockRef}
        className="absolute left-[9vw] top-[30vh] w-[34vw] min-w-[300px] max-w-[500px]"
      >
        <span className="text-micro text-cyan mb-4 block">AI GOVERNANCE PLATFORM</span>
        <h1 className="font-heading text-5xl lg:text-6xl xl:text-7xl font-semibold text-textPrimary leading-[0.95] mb-6">
          AI Compliance.<br />
          <span className="text-gradient">Automated.</span>
        </h1>
        <p className="text-textSecondary text-lg mb-8 max-w-md">
          Scan your AI systems against global regulations. Get an actionable report in minutes.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button className="btn-primary">
            Start Free Scan
          </Button>
          <Button className="btn-secondary">
            View Sample Report
          </Button>
        </div>
      </div>

      {/* Status Panel (right) */}
      <div 
        ref={statusPanelRef}
        className="absolute right-[7vw] top-[30vh] w-[26vw] min-w-[300px] max-w-[380px]"
      >
        <div className="module-card overflow-hidden">
          <div className="module-card-header">
            <span className="font-heading font-semibold text-textPrimary">System Status</span>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-textSecondary text-sm">Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span className="text-textPrimary text-sm font-medium">Monitoring</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-textSecondary text-sm">Last Scan</span>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan" />
                <span className="text-textPrimary text-sm">2 min ago</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-textSecondary text-sm">Next Review</span>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan" />
                <span className="text-textPrimary text-sm">Today</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ticker */}
      <div 
        ref={tickerRef}
        className="absolute left-0 bottom-[6vh] w-full overflow-hidden"
      >
        <div className="flex animate-ticker">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-2 px-4 py-2 mx-2 bg-navy-surface/80 border border-borderSubtle/50 rounded-full whitespace-nowrap"
            >
              <item.icon className="w-4 h-4 text-cyan" />
              <span className="text-textSecondary text-sm">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
