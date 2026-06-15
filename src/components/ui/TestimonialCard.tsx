import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { Testimonial } from '@/data/testimonials';

interface TestimonialCardProps {
  testimonial: Testimonial;
  isActive?: boolean;
}

export function TestimonialCard({ testimonial, isActive = true }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: isActive ? 1 : 0.5, scale: isActive ? 1 : 0.95 }}
      transition={{ duration: 0.5 }}
      className={`relative p-8 md:p-10 bg-card rounded-3xl border border-border ${
        isActive ? 'shadow-xl shadow-primary/5' : ''
      }`}
    >
      {/* Quote Icon */}
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
        <Quote className="w-6 h-6 text-primary" />
      </div>

      {/* Quote */}
      <blockquote className="text-lg md:text-xl font-display text-foreground leading-relaxed mb-8">
        "{testimonial.quote}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-lg font-semibold text-primary">
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <div className="font-medium text-foreground">{testimonial.author}</div>
          <div className="text-sm text-muted-foreground">
            {testimonial.role}, {testimonial.company}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
