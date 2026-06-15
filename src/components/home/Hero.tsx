import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TextReveal } from '@/components/ui/TextReveal';
import { Magnetic } from '@/components/ui/Magnetic';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-noise">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(0 0% 15%) 0%, hsl(0 0% 4%) 100%)',
        }}
      />
      
      {/* Subtle Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground) / 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground) / 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Gold Accent Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
        className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0"
      />

      <div className="container-premium relative z-10 pt-24 md:pt-32 pb-16 md:pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Premium Visualization Studio
            </span>
          </motion.div>

          {/* Headline */}
          <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-semibold text-foreground leading-[1.1] tracking-tight mb-8">
            <TextReveal 
              text="Architectural Clarity." 
              className="justify-center"
              delay={0.2}
              as="h1"
            />
            <div className="flex justify-center mt-2">
              <TextReveal 
                text="Visual Storytelling." 
                className="justify-center text-gradient-gold"
                delay={0.5}
                as="span"
              />
            </div>
          </div>

          {/* Subtext */}
          <TextReveal
            text="We transform architectural concepts into compelling visual narratives. Photorealistic renders, immersive animations, and designs that sell."
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed justify-center"
            delay={0.8}
            as="p"
          />

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          >
            <Magnetic strength={0.5}>
              <Button variant="hero" size="lg" asChild>
                <Link to="/work">
                  View Work
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic strength={0.5}>
              <Button variant="heroOutline" size="lg" asChild>
                <Link to="/contact">
                  Contact Us
                </Link>
              </Button>
            </Magnetic>
          </motion.div>

        </div>
      </div>

      {/* Stats */}
      <div className="container-premium relative z-10 mt-16 md:mt-24 border-t border-border/50 pt-8 md:pt-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
          {[
            { label: 'Projects Completed', value: '500+' },
            { label: 'Happy Clients', value: '100+' },
            { label: 'Awards Won', value: '15' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5 + index * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 rounded-full bg-primary" />
        </motion.div>
      </motion.div>

    </section>
  );
}
