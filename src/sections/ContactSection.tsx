import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Left column animation
      gsap.fromTo(leftColRef.current,
        { x: '-4vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: leftColRef.current,
            start: 'top 80%',
          }
        }
      );

      // Form card animation
      gsap.fromTo(formCardRef.current,
        { x: '4vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formCardRef.current,
            start: 'top 80%',
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section 
      ref={sectionRef} 
      id="contact"
      className="relative bg-navy-primary py-24 lg:py-32 z-[130]"
    >
      {/* Background */}
      <div className="absolute inset-0 vignette" />
      <div className="absolute inset-0 grid-overlay" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Info */}
          <div ref={leftColRef}>
            <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-textPrimary mb-4">
              Get in <span className="text-gradient">touch</span>
            </h2>
            <p className="text-textSecondary text-lg mb-8">
              We'll reply within one business day.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <span className="text-textSecondary text-sm block">Email</span>
                  <a href="mailto:hello@complianceguard.ai" className="text-textPrimary hover:text-cyan transition-colors">
                    hello@complianceguard.ai
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <span className="text-textSecondary text-sm block">Office Hours</span>
                  <span className="text-textPrimary">Mon–Fri, 9am–6pm CET</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div ref={formCardRef}>
            <div className="module-card p-6">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-textPrimary mb-2">
                    Message sent!
                  </h3>
                  <p className="text-textSecondary">
                    We'll get back to you within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-textSecondary text-sm mb-2 block">
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-navy-surface border-borderSubtle text-textPrimary placeholder:text-textSecondary/50"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-textSecondary text-sm mb-2 block">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-navy-surface border-borderSubtle text-textPrimary placeholder:text-textSecondary/50"
                      placeholder="you@company.com"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-textSecondary text-sm mb-2 block">
                      Company
                    </Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="bg-navy-surface border-borderSubtle text-textPrimary placeholder:text-textSecondary/50"
                      placeholder="Your company"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-textSecondary text-sm mb-2 block">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-navy-surface border-borderSubtle text-textPrimary placeholder:text-textSecondary/50 min-h-[120px]"
                      placeholder="How can we help?"
                      required
                    />
                  </div>

                  <Button type="submit" className="btn-primary w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Send message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
