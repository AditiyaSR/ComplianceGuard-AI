import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Database, Cloud, GitBranch, Box, Layers, 
  Cpu, Shield, Lock, FileCode, BarChart3 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const integrations = [
  { icon: Database, name: 'Snowflake', category: 'Data' },
  { icon: Cloud, name: 'AWS', category: 'Cloud' },
  { icon: GitBranch, name: 'GitHub', category: 'Dev' },
  { icon: Box, name: 'Docker', category: 'Infra' },
  { icon: Layers, name: 'Kubernetes', category: 'Infra' },
  { icon: Cpu, name: 'TensorFlow', category: 'ML' },
  { icon: Shield, name: 'Okta', category: 'Auth' },
  { icon: Lock, name: 'Vault', category: 'Security' },
];

export default function IntegrationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const logosRef = useRef<HTMLDivElement[]>([]);
  const detailCardRef = useRef<HTMLDivElement>(null);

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

      // Logos stagger
      logosRef.current.forEach((logo, i) => {
        gsap.fromTo(logo,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            delay: i * 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: logo,
              start: 'top 85%',
            }
          }
        );
      });

      // Detail card
      gsap.fromTo(detailCardRef.current,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: detailCardRef.current,
            start: 'top 80%',
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative bg-navy-primary py-24 lg:py-32 z-[80]"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - Heading + Logos */}
          <div>
            <div ref={headingRef} className="mb-12">
              <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary mb-4">
                Works where you <span className="text-gradient">work</span>
              </h2>
              <p className="text-textSecondary text-lg max-w-lg">
                Connect your model stores, data catalogs, and task trackers—no rip-and-replace.
              </p>
            </div>

            {/* Logo Grid */}
            <div className="grid grid-cols-4 gap-4">
              {integrations.map((integration, index) => (
                <div
                  key={index}
                  ref={el => { if (el) logosRef.current[index] = el; }}
                  className="group flex flex-col items-center gap-2 p-4 rounded-xl bg-navy-surface/50 border border-borderSubtle/30 hover:border-cyan/45 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-borderSubtle/30 flex items-center justify-center group-hover:bg-cyan/20 transition-colors">
                    <integration.icon className="w-5 h-5 text-textSecondary group-hover:text-cyan transition-colors" />
                  </div>
                  <span className="text-textSecondary text-xs group-hover:text-textPrimary transition-colors">
                    {integration.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Detail Card */}
          <div 
            ref={detailCardRef}
            className="lg:sticky lg:top-32"
          >
            <div className="module-card p-6">
              <div className="w-12 h-12 rounded-xl bg-cyan/20 flex items-center justify-center mb-4">
                <FileCode className="w-6 h-6 text-cyan" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-textPrimary mb-3">
                How integrations work
              </h3>
              <p className="text-textSecondary mb-6">
                Sync metadata, pull evidence automatically, and keep everything up to date. Our API connects to your existing toolchain.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-success/20 flex items-center justify-center">
                    <Database className="w-4 h-4 text-success" />
                  </div>
                  <span className="text-textPrimary text-sm">Automatic data lineage tracking</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan/20 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-cyan" />
                  </div>
                  <span className="text-textPrimary text-sm">Real-time compliance metrics</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-amber" />
                  </div>
                  <span className="text-textPrimary text-sm">Policy enforcement at scale</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
