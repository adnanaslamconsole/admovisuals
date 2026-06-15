export interface Project {
  id: string;
  title: string;
  category: 'exterior' | 'interior' | 'animation' | 'floorplan' | 'product';
  year: number;
  tags: string[];
  coverImage: string;
  gallery: string[];
  description: string;
  services: string[];
  timeline: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    id: 'azure-residence',
    title: 'Azure Residence',
    category: 'exterior',
    year: 2024,
    tags: ['Residential', 'Modern', 'Coastal'],
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200&auto=format&fit=crop',
    ],
    description: 'A stunning coastal residence featuring clean lines and panoramic ocean views. The design emphasizes natural light and seamless indoor-outdoor living.',
    services: ['3D Exterior Visuals', 'Architectural Design'],
    timeline: '6 weeks',
    tools: ['3ds Max', 'Corona Renderer', 'Photoshop'],
  },
  {
    id: 'noir-penthouse',
    title: 'Noir Penthouse',
    category: 'interior',
    year: 2024,
    tags: ['Luxury', 'Penthouse', 'Dark Interior'],
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&auto=format&fit=crop',
    ],
    description: 'An opulent penthouse interior with rich textures and dramatic lighting. Every detail crafted to evoke sophistication.',
    services: ['3D Interior Visuals', 'Material Selection'],
    timeline: '4 weeks',
    tools: ['Blender', 'Cycles', 'Substance'],
  },
  {
    id: 'vertex-tower',
    title: 'Vertex Tower',
    category: 'exterior',
    year: 2023,
    tags: ['Commercial', 'Highrise', 'Urban'],
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&auto=format&fit=crop',
    ],
    description: 'A landmark commercial tower designed to redefine the city skyline. Bold geometry meets sustainable design.',
    services: ['3D Exterior Visuals', 'Walkthrough Animation'],
    timeline: '8 weeks',
    tools: ['3ds Max', 'V-Ray', 'After Effects'],
  },
  {
    id: 'serene-villa',
    title: 'Serene Villa',
    category: 'interior',
    year: 2024,
    tags: ['Villa', 'Minimal', 'Japandi'],
    coverImage: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&auto=format&fit=crop',
    ],
    description: 'A tranquil villa interior blending Japanese minimalism with Scandinavian warmth. Natural materials, curated silence.',
    services: ['3D Interior Visuals', 'Furniture Design'],
    timeline: '5 weeks',
    tools: ['SketchUp', 'Lumion', 'Photoshop'],
  },
  {
    id: 'flux-walkthrough',
    title: 'Flux Development',
    category: 'animation',
    year: 2023,
    tags: ['Animation', 'Mixed-Use', 'Urban'],
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&auto=format&fit=crop',
    ],
    description: 'A cinematic walkthrough of a mixed-use development. Dynamic camera movements reveal every spatial narrative.',
    services: ['Walkthrough Animation', '3D Exterior Visuals'],
    timeline: '10 weeks',
    tools: ['Unreal Engine', 'Twinmotion', 'DaVinci'],
  },
  {
    id: 'bloom-floorplan',
    title: 'Bloom Residence',
    category: 'floorplan',
    year: 2024,
    tags: ['Floorplan', 'Residential', '3D'],
    coverImage: 'https://plus.unsplash.com/premium_photo-1682377521625-c656fc1ff3e1?w=800&auto=format&fit=crop',
    gallery: [
      'https://plus.unsplash.com/premium_photo-1682377521625-c656fc1ff3e1?w=1200&auto=format&fit=crop',
      'https://plus.unsplash.com/premium_photo-1682377521741-66b111791809?w=1200&auto=format&fit=crop',
    ],
    description: 'Interactive 3D floor plans bringing spatial understanding to life. Perfect for marketing and client presentations.',
    services: ['Floor Plans', '3D Interior Visuals'],
    timeline: '2 weeks',
    tools: ['AutoCAD', 'Blender', 'Illustrator'],
  },
  {
    id: 'velvet-sofa-concept',
    title: 'Velvet Sofa Concept',
    category: 'product',
    year: 2024,
    tags: ['Product Design', 'Furniture', '3D Render'],
    coverImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=1200&auto=format&fit=crop',
    ],
    description: 'A photorealistic 3D render of a modern velvet sofa, showcasing fabric texture and studio lighting setup.',
    services: ['Product Visualization', '3D Modeling'],
    timeline: '1 week',
    tools: ['3ds Max', 'V-Ray', 'Marvelous Designer'],
  },
  {
    id: 'scandi-chair-design',
    title: 'Scandi Chair Design',
    category: 'product',
    year: 2024,
    tags: ['Furniture', 'Minimalist', 'Studio'],
    coverImage: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503602642458-232111445657?w=1200&auto=format&fit=crop',
    ],
    description: 'Minimalist chair design visualization focusing on wood grain details and ergonomic form.',
    services: ['Product Rendering', 'Catalog Imagery'],
    timeline: '3 days',
    tools: ['Blender', 'Cycles', 'Substance Painter'],
  },
  {
    id: 'essence-bottle-series',
    title: 'Essence Bottle Series',
    category: 'product',
    year: 2024,
    tags: ['Product', 'Cosmetics', 'Branding'],
    coverImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=1200&auto=format&fit=crop',
    ],
    description: 'High-end cosmetic bottle series visualization for a luxury skincare brand launch.',
    services: ['Product Animation', 'Advertising Visuals'],
    timeline: '2 weeks',
    tools: ['Cinema 4D', 'Redshift', 'After Effects'],
  },
];

export const categories = [
  { id: 'all', label: 'All Work' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'animation', label: 'Animation' },
  { id: 'floorplan', label: 'Floor Plans' },
  { id: 'product', label: 'Product' },
] as const;
