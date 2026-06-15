import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MessageSquare, Lightbulb, Layers, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Brief',
    description: 'We begin with a detailed consultation to understand your vision, requirements, and goals.',
    icon: MessageSquare,
  },
  {
    number: '02',
    title: 'Concept',
    description: 'Our team develops initial concepts, exploring perspectives, lighting, and atmosphere.',
    icon: Lightbulb,
  },
  {
    number: '03',
    title: 'Production',
    description: 'We craft your visuals with meticulous attention to materials, lighting, and composition.',
    icon: Layers,
  },
  {
    number: '04',
    title: 'Delivery',
    description: 'Final assets are delivered in all required formats, ready for your marketing needs.',
    icon: CheckCircle2,
  },
];

export function ProcessSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Our Process"
          title="From Vision to Visual"
          description="A streamlined approach that delivers exceptional results, on time and on budget."
        />

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-border to-transparent -translate-x-4" />
              )}

              {/* Step Content */}
              <div className="relative">
                {/* Number */}
                <div className="text-6xl font-display font-bold text-secondary mb-4">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
