import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "We went from 'spreadsheet chaos' to audit-ready in two weeks.",
    name: 'Ava R.',
    role: 'Compliance Lead',
    avatar: '/avatar_01.jpg',
  },
  {
    quote: "The live feed keeps our risk posture visible every day.",
    name: 'Marcus T.',
    role: 'ML Engineer',
    avatar: '/avatar_02.jpg',
  },
  {
    quote: "Our legal team finally has documentation they can defend.",
    name: 'Sofia L.',
    role: 'General Counsel',
    avatar: '/avatar_03.jpg',
  },
];

export default function TestimonialsSection() {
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
          { y: 28, opacity: 0, scale: 0.98 },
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
      className="relative bg-navy-primary py-24 lg:py-32 z-[90]"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary mb-4">
            Trusted by teams shipping <span className="text-gradient">AI</span>
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={el => { if (el) cardsRef.current[index] = el; }}
              className="module-card p-6 group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/45"
            >
              {/* Quote icon */}
              <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 text-cyan" />
              </div>

              {/* Quote text */}
              <p className="text-textPrimary text-lg mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-borderSubtle/50">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div>
                  <span className="text-textPrimary font-medium block">{testimonial.name}</span>
                  <span className="text-textSecondary text-sm">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
