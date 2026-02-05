import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: 'Starter',
    description: 'For small teams getting started',
    price: 199,
    period: 'monthly',
    features: [
      'Up to 3 AI systems',
      'Basic compliance scan',
      '1-page summary report',
      'Email support',
      'Community access',
    ],
    cta: 'Start free',
    highlighted: false,
  },
  {
    name: 'Growth',
    description: 'For scaling AI programs',
    price: 499,
    period: 'monthly',
    features: [
      'Up to 15 AI systems',
      'Advanced compliance scan',
      'Full documentation pack',
      'Live compliance feed',
      'Priority support',
      'API access',
      'Custom integrations',
    ],
    cta: 'Start free',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    price: 999,
    period: 'monthly',
    features: [
      'Unlimited AI systems',
      'Enterprise compliance suite',
      'Custom documentation',
      'Dedicated account manager',
      'SLA guarantee',
      'On-premise option',
      'Advanced analytics',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function PricingSection() {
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

      // Cards stagger
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { y: 32, opacity: 0, scale: i === 1 ? 0.98 : 1 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: i * 0.1,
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
      id="pricing"
      className="relative bg-navy-primary py-24 lg:py-32 z-[100]"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary mb-4">
            Simple pricing. <span className="text-gradient">No hidden fees.</span>
          </h2>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={index}
              ref={el => { if (el) cardsRef.current[index] = el; }}
              className={`module-card p-6 flex flex-col transition-all duration-300 hover:-translate-y-1.5 ${
                plan.highlighted 
                  ? 'border-cyan/50 scale-105 md:scale-110' 
                  : 'hover:border-cyan/45'
              }`}
            >
              {/* Highlighted badge */}
              {plan.highlighted && (
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-4 h-4 text-cyan" />
                  <span className="text-micro text-cyan">MOST POPULAR</span>
                </div>
              )}

              <h3 className="font-heading text-2xl font-semibold text-textPrimary mb-1">
                {plan.name}
              </h3>
              <p className="text-textSecondary text-sm mb-4">
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="font-heading text-4xl font-bold text-textPrimary">
                  ${plan.price}
                </span>
                <span className="text-textSecondary text-sm">/{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-md bg-cyan/20 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-cyan" />
                    </div>
                    <span className="text-textSecondary text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button 
                className={plan.highlighted ? 'btn-primary w-full' : 'btn-secondary w-full'}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="text-center mt-12">
          <p className="text-textSecondary text-sm">
            Need a custom solution? <a href="#contact" className="text-cyan hover:underline">Contact our sales team</a>
          </p>
        </div>
      </div>
    </section>
  );
}
