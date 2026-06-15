import { motion } from 'framer-motion';
import { ArrowRight, PenTool, Building2, Sofa, Video, LayoutGrid, Box } from 'lucide-react';
import type { Service } from '@/data/services';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  PenTool,
  Building2,
  Sofa,
  Video,
  LayoutGrid,
  Box,
};

interface ServiceCardProps {
  service: Service;
  index: number;
  variant?: 'default' | 'compact';
}

export function ServiceCard({ service, index, variant = 'default' }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Box;

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
      >
        <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-lg font-display font-semibold text-foreground mb-2">
          {service.shortTitle}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {service.description}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative p-8 bg-card rounded-3xl border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5"
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300">
        <Icon className="w-7 h-7 text-primary" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
        {service.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed mb-6">
        {service.description}
      </p>

      {/* Meta */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <span className="text-sm text-muted-foreground">
          {service.timeline}
        </span>
        <span className="text-sm font-medium text-primary">
          {service.startingPriceLabel}
        </span>
      </div>

      {/* Hover Arrow */}
      <div className="absolute top-8 right-8 w-10 h-10 rounded-full bg-secondary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
        <ArrowRight className="w-5 h-5 text-primary" />
      </div>
    </motion.div>
  );
}
