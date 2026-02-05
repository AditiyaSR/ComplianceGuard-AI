import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, FileText, AlertTriangle, Paperclip, UserCheck, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const feedItems = [
  { icon: Activity, label: 'Model updated', time: '2m ago', status: 'success' },
  { icon: FileText, label: 'Policy published', time: '15m ago', status: 'success' },
  { icon: AlertTriangle, label: 'Risk threshold crossed', time: '32m ago', status: 'warning' },
  { icon: Paperclip, label: 'Evidence attached', time: '1h ago', status: 'success' },
  { icon: UserCheck, label: 'Review assigned', time: '2h ago', status: 'pending' },
  { icon: CheckCircle, label: 'Sign-off recorded', time: '3h ago', status: 'success' },
];

export default function LiveFeedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const feedPanelRef = useRef<HTMLDivElement>(null);
  const scoreChipRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLDivElement[]>([]);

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
      scrollTl.fromTo(feedPanelRef.current,
        { x: '50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(scoreChipRef.current,
        { x: '20vw', y: '6vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(textBlockRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Feed rows stagger
      rowsRef.current.forEach((row, i) => {
        scrollTl.fromTo(row,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.05 + i * 0.03
        );
      });

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(feedPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(textBlockRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(scoreChipRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-navy-primary z-30"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      {/* Text Block (left) */}
      <div 
        ref={textBlockRef}
        className="absolute left-[9vw] top-[30vh] w-[34vw] min-w-[300px] max-w-[480px]"
      >
        <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary leading-tight mb-6">
          Live compliance <span className="text-gradient">feed</span>
        </h2>
        <p className="text-textSecondary text-lg mb-8">
          Every change is tracked, scored, and logged—so you're always audit-ready.
        </p>
        <Button className="btn-secondary">
          Explore monitoring
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Score Chip */}
      <div 
        ref={scoreChipRef}
        className="absolute right-[34vw] top-[26vh]"
      >
        <div className="module-card px-4 py-3">
          <span className="text-micro text-cyan block mb-1">RISK SCORE</span>
          <div className="flex items-center gap-3">
            <span className="font-heading text-2xl font-bold text-textPrimary">72</span>
            <div className="w-20 h-2 bg-borderSubtle/50 rounded-full overflow-hidden">
              <div className="h-full w-[72%] bg-gradient-to-r from-cyan to-success rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Feed Panel (right) */}
      <div 
        ref={feedPanelRef}
        className="absolute right-[7vw] top-[18vh] w-[30vw] min-w-[320px] max-w-[420px] h-[64vh]"
      >
        <div className="module-card h-full flex flex-col">
          <div className="module-card-header flex items-center justify-between">
            <span className="font-heading font-semibold text-textPrimary">Compliance Events</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-micro text-success">LIVE</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-hidden p-4">
            <div className="space-y-3">
              {feedItems.map((item, index) => (
                <div 
                  key={index}
                  ref={el => { if (el) rowsRef.current[index] = el; }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-navy-surface/50 border border-borderSubtle/30 hover:border-cyan/30 transition-colors"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    item.status === 'success' ? 'bg-success/20' :
                    item.status === 'warning' ? 'bg-amber/20' :
                    'bg-cyan/20'
                  }`}>
                    <item.icon className={`w-4 h-4 ${
                      item.status === 'success' ? 'text-success' :
                      item.status === 'warning' ? 'text-amber' :
                      'text-cyan'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <span className="text-textPrimary text-sm block">{item.label}</span>
                  </div>
                  <span className="text-textSecondary text-xs">{item.time}</span>
                  <div className="w-12 h-1.5 bg-borderSubtle/30 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        item.status === 'success' ? 'bg-success w-full' :
                        item.status === 'warning' ? 'bg-amber w-[70%]' :
                        'bg-cyan w-[40%]'
                      }`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
