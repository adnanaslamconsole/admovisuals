import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CTABand } from '@/components/home/CTABand';
import { motion } from 'framer-motion';
import { Target, Zap, Heart, Award } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'Every pixel matters. We obsess over details that others overlook.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Pushing the boundaries of what\'s possible in architectural visualization.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'We genuinely love what we do, and it shows in every project.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Good enough isn\'t in our vocabulary. We strive for exceptional.',
  },
];

const tools = [
  '3ds Max', 'Blender', 'SketchUp', 'Rhino', 'Revit', 'AutoCAD',
  'Corona Renderer', 'V-Ray', 'Lumion', 'Twinmotion', 'Unreal Engine',
  'Photoshop', 'After Effects', 'DaVinci Resolve', 'Substance Painter',
];

const team = [
  {
    name: 'Alex Rivera',
    role: 'Founder & Creative Director',
    bio: '15 years of experience in architectural visualization.',
  },
  {
    name: 'Sarah Kim',
    role: 'Lead 3D Artist',
    bio: 'Specialist in photorealistic interior rendering.',
  },
  {
    name: 'Marcus Chen',
    role: 'Animation Director',
    bio: 'Bringing architecture to life through motion.',
  },
];

const About = () => {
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
                About Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-foreground leading-tight mb-6">
                The Studio
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We are a collective of architects, artists, and technologists united by a passion for bringing architectural visions to life.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding">
          <div className="container-premium">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mb-6">
                  Architecture Meets Artistry
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2016, ADMO VISUALS emerged from a simple belief: architectural visualization should be indistinguishable from reality, yet more compelling.
                  </p>
                  <p>
                    We've grown from a two-person studio to a global team of specialists, but our philosophy remains unchanged. Every render tells a story. Every animation evokes emotion. Every visual sells a dream.
                  </p>
                  <p>
                    Our work has helped secure over $2 billion in real estate pre-sales and earned recognition from leading architectural publications worldwide.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative aspect-square rounded-3xl overflow-hidden bg-secondary"
              >
                <img
                  src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&auto=format&fit=crop"
                  alt="Our studio"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-card">
          <div className="container-premium">
            <SectionHeading
              eyebrow="Our Values"
              title="What Drives Us"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section-padding">
          <div className="container-premium">
            <SectionHeading
              eyebrow="The Team"
              title="Meet the Creatives"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center text-3xl font-display font-semibold text-primary">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="text-lg font-display font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="section-padding bg-card">
          <div className="container-premium">
            <SectionHeading
              eyebrow="Technology"
              title="Tools We Use"
              description="Industry-leading software for uncompromising quality."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap justify-center gap-3 mt-12"
            >
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 rounded-full bg-background border border-border text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
                >
                  {tool}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        <CTABand />
      </main>
      <Footer />
    </div>
  );
};

export default About;
