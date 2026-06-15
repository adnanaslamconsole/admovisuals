export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  deliverables: string[];
  timeline: string;
  startingPriceLabel: string;
  clientProvides: string[];
  icon: string;
}

export const services: Service[] = [
  {
    slug: 'architectural-design',
    title: 'Architectural Design',
    shortTitle: 'Architecture',
    description: 'Conceptual and detailed architectural design services from initial sketches to construction documents.',
    longDescription: 'We transform your vision into reality through thoughtful architectural design. From initial concept development through detailed construction documentation, our team delivers designs that balance aesthetics, functionality, and buildability.',
    deliverables: [
      'Concept sketches & mood boards',
      'Schematic design drawings',
      'Design development package',
      'Construction documents',
      '3D conceptual models',
    ],
    timeline: '8-16 weeks',
    startingPriceLabel: 'From $15,000',
    clientProvides: [
      'Site survey & documentation',
      'Program requirements',
      'Budget parameters',
      'Timeline expectations',
    ],
    icon: 'PenTool',
  },
  {
    slug: '3d-exterior-visuals',
    title: '3D Exterior Visuals',
    shortTitle: 'Exterior',
    description: 'Photorealistic exterior renders that showcase your project in its best light, day or night.',
    longDescription: 'Our exterior visualization brings your project to life with stunning photorealism. We craft each image to highlight architectural features, material qualities, and the interplay of light and shadow that defines great architecture.',
    deliverables: [
      'High-resolution still images (4K+)',
      'Multiple camera angles',
      'Day & dusk/night variations',
      'Aerial perspectives',
      'Street-level views',
    ],
    timeline: '2-4 weeks',
    startingPriceLabel: 'From $2,500',
    clientProvides: [
      '3D model or CAD drawings',
      'Material specifications',
      'Site context / surroundings',
      'Reference images',
    ],
    icon: 'Building2',
  },
  {
    slug: '3d-interior-visuals',
    title: '3D Interior Visuals',
    shortTitle: 'Interior',
    description: 'Immersive interior renders that capture atmosphere, materials, and the essence of space.',
    longDescription: 'We create interior visualizations that go beyond showing a space—they convey how it feels. Our attention to lighting, textures, and styling transforms technical drawings into emotional experiences.',
    deliverables: [
      'Photorealistic interior stills',
      'Material & finish visualizations',
      'Furniture & décor styling',
      'Multiple lighting scenarios',
      'Detail shots',
    ],
    timeline: '2-3 weeks',
    startingPriceLabel: 'From $1,800',
    clientProvides: [
      'Floor plans & elevations',
      'Material palette',
      'Furniture selections',
      'Mood references',
    ],
    icon: 'Sofa',
  },
  {
    slug: 'walkthrough-animation',
    title: 'Walkthrough & Animation',
    shortTitle: 'Animation',
    description: 'Cinematic architectural animations that guide viewers through your project with purpose.',
    longDescription: 'Our architectural animations are crafted like short films. Every camera movement is intentional, every transition purposeful. We create narratives that help clients and stakeholders truly understand spatial experiences.',
    deliverables: [
      '4K video walkthrough',
      'Cinematic camera paths',
      'Professional color grading',
      'Licensed music & sound design',
      'Multiple format exports',
    ],
    timeline: '4-8 weeks',
    startingPriceLabel: 'From $8,000',
    clientProvides: [
      'Complete 3D model',
      'Approved materials',
      'Key views / sequence notes',
      'Brand guidelines (if any)',
    ],
    icon: 'Video',
  },
  {
    slug: 'floor-plans',
    title: 'Floor Plans',
    shortTitle: 'Floor Plans',
    description: '2D and 3D floor plans that communicate spatial layouts with clarity and style.',
    longDescription: 'Our floor plans combine technical accuracy with visual appeal. Whether for marketing materials or client presentations, we create plans that are both informative and aesthetically refined.',
    deliverables: [
      '2D architectural plans',
      '3D isometric floor plans',
      'Furnished layout options',
      'Area calculations',
      'Print & digital formats',
    ],
    timeline: '1-2 weeks',
    startingPriceLabel: 'From $800',
    clientProvides: [
      'CAD files or sketches',
      'Furniture layout preferences',
      'Branding colors (optional)',
    ],
    icon: 'LayoutGrid',
  },
  {
    slug: 'product-visualization',
    title: 'Product Visualization',
    shortTitle: 'Product',
    description: 'Premium 3D product renders for furniture, fixtures, and architectural elements.',
    longDescription: 'We bring products to life with studio-quality 3D renders. Perfect for catalogs, e-commerce, and marketing, our visualizations highlight form, material, and craftsmanship.',
    deliverables: [
      'Hero product shots',
      '360° turntable animations',
      'Lifestyle context renders',
      'Material variations',
      'Web & print ready files',
    ],
    timeline: '1-3 weeks',
    startingPriceLabel: 'From $1,200',
    clientProvides: [
      '3D model or CAD files',
      'Physical samples (if needed)',
      'Brand guidelines',
      'Usage context',
    ],
    icon: 'Box',
  },
];

export const pricingTiers = [
  {
    name: 'Starter',
    description: 'Perfect for single renders or small projects',
    startingFrom: '$1,500',
    features: [
      'Up to 3 still images',
      '2 revision rounds',
      '7-day delivery',
      'Standard resolution',
      'Email support',
    ],
    popular: false,
  },
  {
    name: 'Studio',
    description: 'Ideal for comprehensive project visualization',
    startingFrom: '$5,000',
    features: [
      'Up to 10 still images',
      '4K resolution',
      'Unlimited revisions',
      'Priority delivery',
      'Dedicated project manager',
      'Source files included',
    ],
    popular: true,
  },
  {
    name: 'Signature',
    description: 'Full-service visualization for flagship projects',
    startingFrom: '$15,000',
    features: [
      'Unlimited deliverables',
      'Animation included',
      'VR/AR ready assets',
      'Rush delivery available',
      'On-call creative direction',
      'Lifetime asset storage',
    ],
    popular: false,
  },
];

export const faqs = [
  {
    question: 'What file formats do you accept?',
    answer: 'We work with all major CAD and 3D formats including .dwg, .skp, .3ds, .max, .blend, .fbx, .obj, and Revit files. If you have drawings in PDF or image format, we can work with those too.',
  },
  {
    question: 'How many revisions are included?',
    answer: 'Our standard packages include 2-3 revision rounds. The Studio and Signature tiers offer unlimited revisions. We work closely with you to ensure satisfaction.',
  },
  {
    question: 'What is your typical turnaround time?',
    answer: 'Standard projects take 2-4 weeks. Rush delivery is available for an additional fee. Complex animations may require 6-10 weeks.',
  },
  {
    question: 'Do you offer virtual staging?',
    answer: 'Yes, we provide virtual staging services for real estate marketing. We can furnish and style empty spaces with photorealistic 3D furniture and décor.',
  },
  {
    question: 'Can you match existing brand guidelines?',
    answer: 'Absolutely. We regularly work with developers and agencies who need visuals that align with existing brand identities. Share your guidelines and we\'ll ensure consistency.',
  },
];
