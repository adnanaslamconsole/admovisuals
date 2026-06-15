import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectGrid } from '@/components/work/ProjectGrid';
import { motion } from 'framer-motion';

const Work = () => {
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
                Portfolio
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-foreground leading-tight mb-6">
                Our Work
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A curated selection of architectural visualizations and design projects that showcase our commitment to excellence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section-padding">
          <div className="container-premium">
            <ProjectGrid />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Work;
