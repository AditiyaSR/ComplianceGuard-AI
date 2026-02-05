import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Database, Shield, FileBarChart, Users, AlertCircle, Download, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const checklistItems = [
  { icon: Database, label: 'Data processing records', checked: true },
  { icon: Shield, label: 'Risk assessment', checked: true },
  { icon: FileBarChart, label: 'Model evaluation summary', checked: true },
  { icon: Users, label: 'Human oversight log', checked: false },
  { icon: AlertCircle, label: 'Incident response plan', checked: false },
];

export default function DocumentVaultSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const docStackRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const nodeRef = useRef<HTMLDivElement>(null);
  const checklistRef = useRef<HTMLDivElement[]>([]);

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
      scrollTl.fromTo(docStackRef.current,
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

      // Checklist stagger
      checklistRef.current.forEach((item, i) => {
        scrollTl.fromTo(item,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1 + i * 0.02
        );
      });

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(docStackRef.current,
        { x: 0, opacity: 1 },
        { x: '-16vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(textBlockRef.current,
        { x: 0, opacity: 1 },
        { x: '16vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(nodeRef.current,
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-pinned bg-navy-primary z-[60]"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      {/* Document Stack (left) */}
      <div 
        ref={docStackRef}
        className="absolute left-[10vw] top-[24vh] w-[36vw] h-[54vh] min-w-[300px]"
      >
        {/* Back card */}
        <div 
          className="absolute module-card opacity-40"
          style={{ 
            transform: 'translate(-1vw, 1vh) rotate(-1.5deg)',
            width: '100%', 
            height: '100%' 
          }}
        />

        {/* Middle card */}
        <div 
          className="absolute module-card opacity-65"
          style={{ 
            transform: 'translate(-0.5vw, 0.5vh) rotate(-0.5deg)',
            width: '100%', 
            height: '100%' 
          }}
        />

        {/* Front card */}
        <div className="absolute module-card" style={{ width: '100%', height: '100%' }}>
          <div className="module-card-header">
            <span className="font-heading font-semibold text-textPrimary">Documentation Pack</span>
          </div>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-cyan/20 flex items-center justify-center">
                <Download className="w-5 h-5 text-cyan" />
              </div>
              <div>
                <span className="text-textPrimary font-medium block">Audit Package</span>
                <span className="text-textSecondary text-sm">5 documents ready</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-textSecondary">Completion</span>
                <span className="text-cyan font-medium">60%</span>
              </div>
              <div className="h-2 bg-borderSubtle/30 rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-gradient-to-r from-cyan to-success rounded-full" />
              </div>
            </div>

            {/* Checklist */}
            <div className="space-y-3">
              {checklistItems.map((item, index) => (
                <div 
                  key={index}
                  ref={el => { if (el) checklistRef.current[index] = el; }}
                  className="flex items-center gap-3"
                >
                  <div className={`w-6 h-6 rounded-md flex items-center justify-center ${
                    item.checked ? 'bg-success/20' : 'bg-borderSubtle/30'
                  }`}>
                    {item.checked ? (
                      <Check className="w-4 h-4 text-success" />
                    ) : (
                      <item.icon className="w-3.5 h-3.5 text-textSecondary" />
                    )}
                  </div>
                  <span className={`text-sm ${item.checked ? 'text-textPrimary' : 'text-textSecondary'}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Node */}
      <div 
        ref={nodeRef}
        className="absolute left-[48vw] top-[62vh] w-3.5 h-3.5 bg-cyan rounded-full node-glow animate-pulse-node"
      />

      {/* Text Block (right) */}
      <div 
        ref={textBlockRef}
        className="absolute left-[56vw] top-[30vh] w-[36vw] min-w-[300px] max-w-[500px]"
      >
        <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary leading-tight mb-6">
          Audit-ready <span className="text-gradient">documentation</span>
        </h2>
        <p className="text-textSecondary text-lg mb-8">
          Generate the policies, records, and evidence packs auditors actually want to see.
        </p>
        <Button className="btn-secondary">
          <Download className="w-4 h-4 mr-2" />
          Download sample pack
        </Button>
      </div>
    </section>
  );
}
