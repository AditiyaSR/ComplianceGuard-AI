import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const radarRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0%-30%)
      scrollTl.fromTo(cardRef.current,
        { y: '60vh', scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(radarRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 0.12, ease: 'none' },
        0
      );

      scrollTl.fromTo(buttonsRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // Floating nodes
      nodesRef.current.forEach((node, i) => {
        scrollTl.fromTo(node,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'back.out(1.7)' },
          0.1 + i * 0.03
        );
      });

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(cardRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(radarRef.current,
        { opacity: 0.12 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-navy-primary z-[120]"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      {/* Background Radar */}
      <div 
        ref={radarRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: 'min(90vh, 80vw)', height: 'min(90vh, 80vw)' }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-cyan-dim" />
        <div className="absolute inset-[20%] rounded-full border border-borderSubtle/30" />
        <div className="absolute inset-[40%] rounded-full border border-borderSubtle/20" />
        <div className="absolute inset-0 rounded-full radar-sweep" />
      </div>

      {/* Floating Nodes */}
      <div 
        ref={el => { if (el) nodesRef.current[0] = el; }}
        className="absolute left-[15vw] top-[30vh] w-3 h-3 bg-cyan rounded-full node-glow animate-pulse-node"
      />
      <div 
        ref={el => { if (el) nodesRef.current[1] = el; }}
        className="absolute right-[18vw] top-[25vh] w-2 h-2 bg-cyan/60 rounded-full animate-float"
        style={{ animationDelay: '-1s' }}
      />
      <div 
        ref={el => { if (el) nodesRef.current[2] = el; }}
        className="absolute left-[20vw] bottom-[25vh] w-2.5 h-2.5 bg-cyan/80 rounded-full animate-float"
        style={{ animationDelay: '-2s' }}
      />
      <div 
        ref={el => { if (el) nodesRef.current[3] = el; }}
        className="absolute right-[15vw] bottom-[30vh] w-3 h-3 bg-cyan rounded-full node-glow animate-pulse-node"
        style={{ animationDelay: '-1.3s' }}
      />

      {/* CTA Card */}
      <div 
        ref={cardRef}
        className="absolute left-1/2 top-[52vh] -translate-x-1/2 -translate-y-1/2 w-[84vw] max-w-[1100px]"
      >
        <div className="module-card p-8 lg:p-12 text-center">
          <h2 className="font-heading text-4xl lg:text-5xl xl:text-6xl font-semibold text-textPrimary mb-4">
            Ready to make your AI <span className="text-gradient">compliant?</span>
          </h2>
          <p className="text-textSecondary text-lg mb-8 max-w-xl mx-auto">
            Start your free scan today. No credit card required.
          </p>
          
          <div ref={buttonsRef} className="flex flex-wrap justify-center gap-4">
            <Button className="btn-primary text-lg px-8 py-4">
              Start Free Scan
            </Button>
            <Button className="btn-secondary text-lg px-8 py-4">
              Talk to Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
