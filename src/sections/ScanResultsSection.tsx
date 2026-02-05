import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, AlertTriangle, FileCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function ScanResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardStackRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);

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
      scrollTl.fromTo(cardStackRef.current,
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(textBlockRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(nodeRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'back.out(1.7)' },
        0.15
      );

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(cardStackRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(textBlockRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(nodeRef.current,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-navy-primary z-20"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      {/* Card Stack (left) */}
      <div 
        ref={cardStackRef}
        className="absolute left-[8vw] top-[22vh] w-[38vw] h-[56vh] min-w-[320px]"
      >
        {/* Back card */}
        <div 
          className="absolute module-card opacity-50"
          style={{ 
            transform: 'translate(-1.2vw, 1.2vh) rotate(-2deg)',
            width: '100%', 
            height: '100%' 
          }}
        >
          <div className="p-6">
            <div className="h-4 w-24 bg-borderSubtle/30 rounded mb-4" />
            <div className="space-y-3">
              <div className="h-3 w-full bg-borderSubtle/20 rounded" />
              <div className="h-3 w-4/5 bg-borderSubtle/20 rounded" />
              <div className="h-3 w-3/5 bg-borderSubtle/20 rounded" />
            </div>
          </div>
        </div>

        {/* Middle card */}
        <div 
          className="absolute module-card opacity-75"
          style={{ 
            transform: 'translate(-0.6vw, 0.6vh) rotate(-1deg)',
            width: '100%', 
            height: '100%' 
          }}
        >
          <div className="p-6">
            <div className="h-4 w-32 bg-borderSubtle/40 rounded mb-4" />
            <div className="space-y-3">
              <div className="h-3 w-full bg-borderSubtle/30 rounded" />
              <div className="h-3 w-5/6 bg-borderSubtle/30 rounded" />
              <div className="h-3 w-4/5 bg-borderSubtle/30 rounded" />
            </div>
          </div>
        </div>

        {/* Front card */}
        <div className="absolute module-card" style={{ width: '100%', height: '100%' }}>
          <div className="module-card-header flex items-center justify-between">
            <span className="font-heading font-semibold text-textPrimary">Compliance Report</span>
            <span className="text-micro text-cyan">LIVE</span>
          </div>
          <div className="p-6">
            {/* Score */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full border-4 border-cyan flex items-center justify-center">
                <span className="font-heading text-2xl font-bold text-cyan">72</span>
              </div>
              <div>
                <span className="text-textSecondary text-sm block">Compliance Score</span>
                <span className="text-success text-sm font-medium">+12% from last scan</span>
              </div>
            </div>

            {/* Findings */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center">
                  <Globe className="w-4 h-4 text-success" />
                </div>
                <div className="flex-1">
                  <span className="text-textPrimary text-sm block">Regulatory Mapping</span>
                  <span className="text-textSecondary text-xs">EU AI Act, GDPR aligned</span>
                </div>
                <span className="text-success text-sm">Pass</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber/20 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-amber" />
                </div>
                <div className="flex-1">
                  <span className="text-textPrimary text-sm block">Gap Analysis</span>
                  <span className="text-textSecondary text-xs">3 issues need attention</span>
                </div>
                <span className="text-amber text-sm">Review</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan/20 flex items-center justify-center">
                  <FileCheck className="w-4 h-4 text-cyan" />
                </div>
                <div className="flex-1">
                  <span className="text-textPrimary text-sm block">Evidence Trail</span>
                  <span className="text-textSecondary text-xs">Audit-ready documentation</span>
                </div>
                <span className="text-cyan text-sm">Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Node */}
      <div 
        ref={nodeRef}
        className="absolute left-[48vw] top-[34vh] w-3.5 h-3.5 bg-cyan rounded-full node-glow animate-pulse-node"
      />

      {/* Text Block (right) */}
      <div 
        ref={textBlockRef}
        className="absolute left-[56vw] top-[30vh] w-[36vw] min-w-[300px] max-w-[500px]"
      >
        <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary leading-tight mb-6">
          A complete compliance picture—<span className="text-gradient">instantly.</span>
        </h2>
        
        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-cyan/20 flex items-center justify-center mt-0.5">
              <Globe className="w-3.5 h-3.5 text-cyan" />
            </div>
            <p className="text-textSecondary">
              Regulatory mapping across EU AI Act, GDPR, and emerging rules
            </p>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-cyan/20 flex items-center justify-center mt-0.5">
              <AlertTriangle className="w-3.5 h-3.5 text-cyan" />
            </div>
            <p className="text-textSecondary">
              Gap analysis with prioritized remediation steps
            </p>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-cyan/20 flex items-center justify-center mt-0.5">
              <FileCheck className="w-3.5 h-3.5 text-cyan" />
            </div>
            <p className="text-textSecondary">
              Evidence trails ready for auditors
            </p>
          </div>
        </div>

        <Button className="btn-secondary">
          See how it works
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </section>
  );
}
