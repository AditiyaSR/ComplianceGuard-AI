import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scan, Map, FileText, History, ListChecks, Users, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Scan,
    title: 'AI System Scan',
    description: 'Map components, data flows, and risk exposure.',
  },
  {
    icon: Map,
    title: 'Regulatory Mapping',
    description: 'Stay aligned as rules evolve.',
  },
  {
    icon: FileText,
    title: 'Model Cards',
    description: 'Generate transparent system documentation.',
  },
  {
    icon: History,
    title: 'Audit Trails',
    description: 'Immutable logs with timestamps and owners.',
  },
  {
    icon: ListChecks,
    title: 'Remediation Plans',
    description: 'Prioritized tasks with deadlines.',
  },
  {
    icon: Users,
    title: 'Stakeholder Reviews',
    description: 'Collaborate, comment, and sign off.',
  },
];

export default function FeatureGridSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
          }
        }
      );

      // Cards stagger animation
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { y: 28, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: i * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="features"
      className="relative bg-navy-primary py-24 lg:py-32 z-40"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary mb-4">
            Everything you need to stay <span className="text-gradient">compliant</span>
          </h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">
            One platform for scanning, documenting, and proving compliance—continuously.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={el => { if (el) cardsRef.current[index] = el; }}
              className="module-card p-6 group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/45"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center mb-4 group-hover:bg-cyan/20 transition-colors">
                <feature.icon className="w-6 h-6 text-cyan" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-textPrimary mb-2">
                {feature.title}
              </h3>
              <p className="text-textSecondary text-sm mb-4">
                {feature.description}
              </p>
              <div className="flex items-center text-cyan text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more
                <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
