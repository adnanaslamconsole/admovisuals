import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Check, MessageCircle } from 'lucide-react';

const projectTypes = [
  'Exterior Visualization',
  'Interior Visualization',
  'Walkthrough Animation',
  'Floor Plans',
  'Architectural Design',
  'Product Visualization',
];

const budgetRanges = [
  'Under $2,500',
  '$2,500 - $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000+',
];

const timelines = [
  'ASAP (Rush)',
  '2-4 weeks',
  '1-2 months',
  '3+ months',
  'Flexible',
];

const contactFormSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  whatsapp: z
    .string()
    .min(8, 'Please enter a valid WhatsApp number.')
    .regex(/^[+]?\d[\d\s-]{6,}$/, 'Please enter a valid WhatsApp number.'),
  projectType: z.string().min(1, 'Please select a project type.'),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10, 'Tell us more about your project.'),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      whatsapp: '',
      projectType: '',
      budget: '',
      timeline: '',
      message: '',
    },
  });

  const formatWhatsAppURL = (phone: string, text: string) => {
    const cleanedPhone = phone.replace(/\D/g, '');
    const encodedText = encodeURIComponent(text);
    return `https://wa.me/${cleanedPhone}?text=${encodedText}`;
  };

  const onSubmit = (data: ContactFormValues) => {
    const lines = [
      'Hello Admo Visuals,',
      '',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `WhatsApp: ${data.whatsapp}`,
      `Project Type: ${data.projectType}`,
      `Budget: ${data.budget || 'Not specified'}`,
      `Timeline: ${data.timeline || 'Flexible'}`,
      '',
      'Project Details:',
      data.message,
    ];

    const whatsappMessage = lines.join('\n');
    const whatsappUrl = formatWhatsAppURL('+91-7897773335', whatsappMessage);
    window.open(whatsappUrl, '_blank');

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 3000);
  };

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
                Contact
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-foreground leading-tight mb-6">
                Let's Create Together
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Ready to bring your vision to life? Tell us about your project and let's start a conversation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="section-padding">
          <div className="container-premium">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-1"
              >
                <h2 className="text-2xl font-display font-semibold text-foreground mb-6">
                  Get in Touch
                </h2>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Email</h3>
                      <a
                        href="mailto:info@admovisuals.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        info@admovisuals.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Phone</h3>
                      <a
                        href="tel:+1234567890"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +91-7897773335
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">WhatsApp</h3>
                      <a
                        href="https://wa.me/+91-7897773335"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        Chat with us
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Studio</h3>
                      <p className="text-muted-foreground">
                         Studio 201, Admo Visuals<br />
                         Golf City Lucknow, India.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-8 aspect-video rounded-2xl bg-secondary overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <MapPin className="w-8 h-8 opacity-30" />
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2"
              >
                <div className="bg-card rounded-3xl border border-border p-8 md:p-10">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-16 text-center"
                    >
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-2xl font-display font-semibold text-foreground mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-muted-foreground">
                        We'll get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      {/* Name & Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Name *
                          </label>
                          <Input
                            type="text"
                            {...register('name')}
                            placeholder="Your name"
                            aria-invalid={!!errors.name}
                            className="bg-secondary border-border h-12"
                          />
                          {errors.name && (
                            <p className="mt-2 text-sm text-destructive">{errors.name.message}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Email *
                          </label>
                          <Input
                            type="email"
                            {...register('email')}
                            placeholder="you@company.com"
                            aria-invalid={!!errors.email}
                            className="bg-secondary border-border h-12"
                          />
                          {errors.email && (
                            <p className="mt-2 text-sm text-destructive">{errors.email.message}</p>
                          )}
                        </div>
                      </div>

                      {/* WhatsApp */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          WhatsApp *
                        </label>
                        <Input
                          type="tel"
                          {...register('whatsapp')}
                          placeholder="+1 234 567 8900"
                          aria-invalid={!!errors.whatsapp}
                          className="bg-secondary border-border h-12"
                        />
                        {errors.whatsapp && (
                          <p className="mt-2 text-sm text-destructive">{errors.whatsapp.message}</p>
                        )}
                      </div>

                      {/* Project Type */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Project Type *
                        </label>
                        <select
                          {...register('projectType')}
                          aria-invalid={!!errors.projectType}
                          className="w-full h-12 px-4 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="">Select a service</option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.projectType && (
                          <p className="mt-2 text-sm text-destructive">{errors.projectType.message}</p>
                        )}
                      </div>

                      {/* Budget & Timeline */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Budget Range
                          </label>
                          <select
                            {...register('budget')}
                            className="w-full h-12 px-4 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          >
                            <option value="">Select budget</option>
                            {budgetRanges.map((range) => (
                              <option key={range} value={range}>
                                {range}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Timeline
                          </label>
                          <select
                            {...register('timeline')}
                            className="w-full h-12 px-4 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          >
                            <option value="">Select timeline</option>
                            {timelines.map((timeline) => (
                              <option key={timeline} value={timeline}>
                                {timeline}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Project Details *
                        </label>
                        <Textarea
                          {...register('message')}
                          placeholder="Tell us about your project, goals, and any specific requirements..."
                          rows={6}
                          aria-invalid={!!errors.message}
                          className="bg-secondary border-border resize-none"
                        />
                        {errors.message && (
                          <p className="mt-2 text-sm text-destructive">{errors.message.message}</p>
                        )}
                      </div>

                      {/* Submit */}
                      <Button type="submit" variant="hero" className="w-full sm:w-auto">
                        <Send className="w-5 h-5" />
                        Send Message
                      </Button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
