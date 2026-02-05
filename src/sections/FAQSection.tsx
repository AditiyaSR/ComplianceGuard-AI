import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'What regulations do you cover?',
    answer: 'We cover the EU AI Act, GDPR, and emerging AI regulations globally. Our platform stays updated as new regulations are introduced, ensuring your compliance posture remains current.',
  },
  {
    question: 'How long does a scan take?',
    answer: 'Most scans complete within 5-10 minutes depending on the complexity of your AI system. Our automated analysis engine processes your system description and generates a comprehensive report instantly.',
  },
  {
    question: 'Can we export audit evidence?',
    answer: 'Yes, all compliance documentation can be exported in multiple formats including PDF, Markdown, and JSON. Our audit-ready packs include all necessary evidence trails and timestamps.',
  },
  {
    question: 'Do you support on-premise deployments?',
    answer: 'Enterprise customers can opt for on-premise or private cloud deployments. Contact our sales team to discuss your specific infrastructure requirements.',
  },
  {
    question: 'What happens after the free scan?',
    answer: 'After your free scan, you\'ll receive a compliance score and summary report. To access detailed gap analysis, remediation plans, and documentation generation, you can upgrade to a paid plan.',
  },
  {
    question: 'How do you handle data privacy?',
    answer: 'We take data privacy seriously. Your system descriptions and compliance data are encrypted at rest and in transit. We never train our models on your data, and you can request data deletion at any time.',
  },
];

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);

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

      // Accordion animation
      gsap.fromTo(accordionRef.current,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: accordionRef.current,
            start: 'top 85%',
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="faq"
      className="relative bg-navy-primary py-24 lg:py-32 z-[110]"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      <div className="relative max-w-3xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div ref={headingRef} className="mb-12">
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary mb-4">
            Questions <span className="text-gradient">& Answers</span>
          </h2>
        </div>

        {/* Accordion */}
        <div ref={accordionRef}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="module-card border-0 px-6 data-[state=open]:border-cyan/30"
              >
                <AccordionTrigger className="text-textPrimary font-heading font-semibold text-left hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-textSecondary pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
