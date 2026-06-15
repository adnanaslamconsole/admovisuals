import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/button';
import { pricingTiers } from '@/data/services';
import { Link } from 'react-router-dom';

export function PricingSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Pricing"
          title="Transparent Investment"
          description="Flexible packages designed for projects of every scale."
        />

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-16">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                tier.popular
                  ? 'bg-primary/5 border-primary/30'
                  : 'bg-card border-border'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary rounded-full text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}

              {/* Tier Name */}
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                {tier.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                {tier.description}
              </p>

              {/* Price */}
              <div className="mb-8">
                <span className="text-sm text-muted-foreground">Starting from</span>
                <div className="text-4xl font-display font-bold text-foreground">
                  {tier.startingFrom}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant={tier.popular ? 'premium' : 'premiumOutline'}
                className="w-full"
                asChild
              >
                <Link to="/contact">Get Started</Link>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-muted-foreground mt-8">
          All prices are starting points. Final quotes based on project scope.
        </p>
      </div>
    </section>
  );
}
