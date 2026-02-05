import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plug, Scan, FileText, Wrench, BadgeCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const timelineSteps = [
  { 
    icon: Plug, 
    number: '01',
    title: 'Connect', 
    description: 'Import systems and policies.' 
  },
  { 
    icon: Scan, 
    number: '02',
    title: 'Scan', 
    description: 'Identify gaps and risk drivers.' 
  },
  { 
    icon: FileText, 
    number: '03',
    title: 'Document', 
    description: 'Generate evidence and records.' 
  },
  { 
    icon: Wrench, 
    number: '04',
    title: 'Remediate', 
    description: 'Assign tasks and track fixes.' 
  },
  { 
    icon: BadgeCheck, 
    number: '05',
    title: 'Certify', 
    description: 'Sign off and stay monitoring.' 
  },
];

export default function WorkflowTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const timelineCardRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<HTMLDivElement[]>([]);
  const floatingNodeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        }
      });

      // ENTRANCE (0%-30%)
      scrollTl.fromTo(timelineCardRef.current,
        { x: '50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(textBlockRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Path draw
      if (pathRef.current) {
        const pathLength = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
        scrollTl.to(pathRef.current, 
          { strokeDashoffset: 0, ease: 'none' }, 
          0
        );
      }

      // Nodes stagger
      nodesRef.current.forEach((node, i) => {
        scrollTl.fromTo(node,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'back.out(1.7)' },
          0.05 + i * 0.04
        );
      });

      scrollTl.fromTo(floatingNodeRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'back.out(1.7)' },
        0.2
      );

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(timelineCardRef.current,
        { x: 0, opacity: 1 },
        { x: '16vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(textBlockRef.current,
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(floatingNodeRef.current,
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
      id="workflow"
      className="section-pinned bg-navy-primary z-[70]"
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
          From scan to <span className="text-gradient">sign-off</span>
        </h2>
        <p className="text-textSecondary text-lg">
          A clear process your team can follow—without becoming compliance experts.
        </p>
      </div>

      {/* Timeline Card (right) */}
      <div 
        ref={timelineCardRef}
        className="absolute right-[7vw] top-[20vh] w-[30vw] min-w-[320px] max-w-[420px] h-[60vh]"
      >
        <div className="module-card h-full p-6">
          {/* SVG Path */}
          <svg 
            className="absolute left-8 top-6 w-1 h-[calc(100%-3rem)]" 
            viewBox="0 0 4 400"
            preserveAspectRatio="none"
          >
            <path
              ref={pathRef}
              d="M 2 0 L 2 400"
              stroke="#22D3EE"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          {/* Timeline Steps */}
          <div className="relative space-y-6 pl-16">
            {timelineSteps.map((step, index) => (
              <div 
                key={index}
                ref={el => { if (el) nodesRef.current[index] = el; }}
                className="relative"
              >
                {/* Node */}
                <div className="absolute -left-16 top-0 w-8 h-8 rounded-full bg-navy-surface border-2 border-cyan flex items-center justify-center">
                  <span className="font-mono text-xs text-cyan font-bold">{step.number}</span>
                </div>

                {/* Content */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
                    <step.icon className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-textPrimary">{step.title}</h4>
                    <p className="text-textSecondary text-sm">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Node */}
      <div 
        ref={floatingNodeRef}
        className="absolute right-[18vw] top-[74vh] w-3.5 h-3.5 bg-cyan rounded-full node-glow animate-pulse-node"
      />
    </section>
  );
}
