import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { CTABand } from '@/components/home/CTABand';
import { services, faqs } from '@/data/services';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-noise">
          <div 
            className="absolute inset-0 z-0"
            style={{
              background: 'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(0 0% 12%) 0%, hsl(0 0% 4%) 100%)',
            }}
          />
          <div className="container-premium relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
                Services
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-foreground leading-tight mb-6">
                What We Offer
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Comprehensive visualization services tailored to bring your architectural vision to life with precision and artistry.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding">
          <div className="container-premium">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={service.slug} service={service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section-padding bg-card">
          <div className="container-premium">
            <SectionHeading
              eyebrow="FAQs"
              title="Common Questions"
              description="Everything you need to know about working with us."
            />

            <div className="max-w-3xl mx-auto mt-12">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <AccordionItem
                      value={`item-${index}`}
                      className="bg-background rounded-2xl border border-border px-6 data-[state=open]:border-primary/30"
                    >
                      <AccordionTrigger className="text-left font-display font-medium text-foreground py-5 hover:no-underline hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </div>
  );
};

export default Services;
