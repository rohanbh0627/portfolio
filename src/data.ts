import { Project, SkillItem, ProcessStep, ToolItem, Testimonial, SocialLink } from './types';

export const HERO_STATS = [
  { value: '50M+', label: 'Views Generated' },
  { value: '500+', label: 'Videos Created' },
  { value: '100+', label: 'Brands Worked With' },
  { value: '5+', label: 'Years Creative Experience' }
];

export const BIOGRAPHY = {
  name: 'Rohan Bhardwaj',
  role: 'AI Video Editor & Creative Director',
  homebase: 'Mumbai & Global Server Nodes',
  intro: 'I am a creative technologist, film craftsman, and pioneer of the upcoming AI cinematic wave. My work fuses standard Hollywood editorial standards with cutting-edge artificial intelligence pipelines.',
  detailed: 'With a background in traditional editing and visual effects, I discovered that AI represents a massive camera upgrade for the mind. Today, I build award-winning cinematic experiences, luxury product narratives, and music videos by steering top generative models (Runway, Sora, Kling, midjourney) and composing them in industry-standard suites like DaVinci Resolve and Premiere Pro. I enable global brands and high-profile artists to materialize dreams with cinematic clarity.',
  photo: 'https://i.ibb.co/nsBrn44P/Untitled-design.png'
};

export const SKILL_ITEMS: SkillItem[] = [
  {
    id: '1',
    title: 'AI Filmmaking',
    description: 'Directing complex narrative sequences from raw prompt synthesis all the way to coherent physical-motion upscales.',
    icon: 'Film',
    glowColor: 'from-electric-gold to-yellow-600'
  },
  {
    id: '2',
    title: 'Prompt Engineering',
    description: 'Mastery over token-weighting, lighting-direction cues, and negative-weighting in advanced visual generators.',
    icon: 'Sparkles',
    glowColor: 'from-amber-400 to-electric-gold'
  },
  {
    id: '3',
    title: 'Smart Editing & VFX',
    description: 'Integrating dynamic masking, optical-flow tracking, custom color grading, and heavy spatial denoising.',
    icon: 'Layers',
    glowColor: 'from-orange-500 to-amber-500'
  },
  {
    id: '4',
    title: 'Creative Direction',
    description: 'Guiding global projects from concept, scriptwriting, sonic layout, character design, up to the complete master output.',
    icon: 'Tv',
    glowColor: 'from-yellow-400 to-amber-600'
  },
  {
    id: '5',
    title: 'Lux Ad Design',
    description: 'Engineering stunning photorealistic reflections and micro-displacement materials for luxury consumer products.',
    icon: 'Crown',
    glowColor: 'from-yellow-500 to-yellow-300'
  },
  {
    id: '6',
    title: 'DaVinci/Premiere Master',
    description: 'Ultra-fast timeline navigation, multi-cam sequences, audio level diagnostics, and premium HDR grading workflows.',
    icon: 'SlashingIcon', // Handled fallback
    glowColor: 'from-electric-gold to-orange-400'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'cybernetic-eden',
    title: 'The Cybernetic Eden',
    category: 'Cinematic AI Shorts',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800', // Surreal golden flora
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cinematic-dust-particles-flowing-slowly-31950-large.mp4',
    description: 'A visual poem exploring a world where synthetic nature and advanced AI minds merge into one organism.',
    story: 'Designed as a submission for the global AI Film festival, this digital project visualizes the concept of synthetic photosynthesis. High-grain light leaks combined with botanical structures designed in Midjourney v6 were brought to life through extreme temporal consistency tests. It portrays a breathtaking world of carbon-steel flower vines blooming at golden hour.',
    tools: ['Runway Gen-3 Alpha', 'Midjourney v6', 'Topaz Video AI', 'After Effects'],
    behindTheScenes: 'We prompted over 400 continuous video loops, manually selecting the 42 most physics-coherent runs. Each loop was run into a depth-mapping filter in After Effects, with artificial volumetric dust particles injected inside the 3D visual channels for optimal depth.',
    results: 'Reached over 12M organic impressions on YouTube, winning the Special Jury Mention for Aesthetic Excellence.'
  },
  {
    id: 'aura-chronos-gold',
    title: 'Aura: Chronos Gold',
    category: 'Luxury Jewellery Ads',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800', // Luxury golden jewelry close-up
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-lens-flare-on-a-camera-screen-34239-large.mp4',
    description: 'A mesmerizing product showcase simulating organic liquid gold freezing into diamond-encrusted elite bands.',
    story: 'Requested by a premium Swiss luxury brand, this ad had to feel expensive, tactile, and completely otherworldly. Since actual physical simulations of high-viscosity gold require weeks of rendering, we built custom fluid AI prompts and layered them with classical physical 3D elements in Cinema 4D.',
    tools: ['Kling AI (Pro)', 'Cinema 4D', 'DaVinci Resolve Studio', 'Leonardo.Ai'],
    behindTheScenes: 'Leveraged Kling AI’s high-precision speed controls to simulate realistic surface tension. The glowing gold material was color-graded using Custom 3D LUTs that reference authentic 24-carat reflections captured in professional physical studios.',
    results: 'Injected a 240% increase in VIP pre-order signups and established a new creative template for the digital campaign.'
  },
  {
    id: 'neon-horizon',
    title: 'Neon Horizon',
    category: 'Music Videos',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800', // Epic glowing red lights visual
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-smoke-and-ambient-lighting-background-34241-large.mp4',
    description: 'Retro-futuristic synthwave music video rendering neon speedways, liquid light leaks, and camera-bound visual rifts.',
    story: 'For the hit record by Starlight, we created a story about an artificial driver traversing digital Tokyo. Real neon vehicle plates were combined with high-tempo kinetic transition speeds generated via Runway AI.',
    tools: ['Runway Gen-3', 'Adobe Premiere Pro', 'Stable Diffusion XL', 'Suno AI'],
    behindTheScenes: 'We used green-screen physical actors inside a static mock vehicle cockpit, then projected AI-generated high-speed neon landscapes onto their faces and windshields using a 10K lumens cinematic laser projector.',
    results: 'Topped the Indie Synthwave Charts on YouTube for 6 weeks, gaining the Best Creative Visuals award at IndieVibe.'
  },
  {
    id: 'savage-speed-beast',
    title: 'Savage Energy Campaign',
    category: 'Product Advertisements',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800', // Fit runner action splash style
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-32219-large.mp4',
    description: 'An adrenaline-fueled, hyperactive sports energy commercial using AI-interpolated splashes and lightning kinetics.',
    story: 'Savage Drinks asked for a digital visual that encapsulates pure, raw human drive. By matching high-speed runner shots with generative electric discharges and splash-particles, we generated a 15-second cinematic booster.',
    tools: ['Veo AI', 'Adobe After Effects', 'Red Giant Particular', 'DaVinci Resolve'],
    behindTheScenes: 'We trained a custom DreamBooth model on the specific bottle design. Using Veo, we instructed water-splashes and electrical sparks to coil around the bottle in complete coordination with the dynamic sound design.',
    results: 'Broadcast globally across all sports networks of Savage Drinks, gathering 18M views in its first week.'
  },
  {
    id: 'mindflow-podcast',
    title: 'The Mind Blueprint Visuals',
    category: 'Podcast Productions',
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800', // Warm micro-vintage podcast environment
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-smoke-and-ambient-lighting-background-34241-large.mp4',
    description: 'A dynamic visual background backdrop system that generates real-time abstract representations of topics being spoken of.',
    story: 'Designed to elevate long-form spoken-word content, this tech system listens to transcription-tokens and outputs beautifully artistic visual structures. Each section dynamically animates, removing the boredom of static talking-head interviews.',
    tools: ['Gemini 1.5 Pro API', 'Midjourney', 'After Effects Frame Engine'],
    behindTheScenes: 'A bespoke automated server pipeline maps audio transcripts to highly curated cinematic art prompts, rendering subtle looping assets that perfectly synchronize with conversation intervals.',
    results: 'Audience watch time retention rose from a standard 33% up to an astonishing 72%, setting a peak podcast watch milestone.'
  },
  {
    id: 'ancient-whispers',
    title: 'Ancient Whispers: Silk',
    category: 'Brand Films',
    image: 'https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?q=80&w=800', // Focus hands weaving yarn close-up
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-lens-flare-on-a-camera-screen-34239-large.mp4',
    description: 'A warm, high-grain nostalgic Super 8mm brand film illustrating the raw hand-crafting behind organic luxury silk threads.',
    story: 'A narrative advertisement representing ancient traditional silk weavers. The visual language utilizes warm light leaks, shallow depth of field, and micro AI-assisted visual reconstruction to paint a tactile masterwork.',
    tools: ['Kling AI', 'Photoshop Generative Fill', 'DaVinci Resolve Studio'],
    behindTheScenes: 'Shot on vintage analog glass, then upscaled. An AI-assisted grain-stabilization and film-emulation node structure was built in DaVinci Resolve to fuse the high-grain analog texture with modern ultra-high dynamic range.',
    results: 'Won Best Organic Commercial at the Indie Brand Film Festival and went viral on global premium design curation blogs.'
  }
];

export const CREATIVE_PROCESS: ProcessStep[] = [
  {
    id: 1,
    title: 'Vision & Concept',
    subtitle: 'THE BLUEPRINT',
    description: 'Deep narrative analysis, script generation, and core thematic outlining of the project vibe. We choose the precise emotional frequencies and visual targets.'
  },
  {
    id: 2,
    title: 'Storyboard & Prompt Design',
    subtitle: 'THE CODES',
    description: 'Translating text concepts into bespoke high-fidelity prompts. Tuning parameters for aspect ratios, lighting temperatures, and camera dynamics.'
  },
  {
    id: 3,
    title: 'AI Generative Production',
    subtitle: 'THE HARVEST',
    description: 'Iterative generation across Kling, Runway Gen-3, and Veo. Filtering thousands of spatial frames to extract premium-physics visual motion.'
  },
  {
    id: 4,
    title: 'Timeline Editorial & VFX',
    subtitle: 'THE FUSION',
    description: 'We stitch high-fidelity AI clips into industry standard DaVinci timelines. Applying dynamic camera speed-ramps, optical masks, and complex 3D texturing.'
  },
  {
    id: 5,
    title: 'Color Grading & Soundscapes',
    subtitle: 'THE ALCHEMY',
    description: 'Handcrafting cinematic look-up tables (LUTs) to create beautiful matte-black and electric-gold shadows. Mixing custom atmospheric synth-drones and audio.'
  },
  {
    id: 6,
    title: 'Premium Film Output',
    subtitle: 'THE UNVEILING',
    description: 'A fully realized cinema-level film, mastered to premium formats and optimized to go completely viral, capturing hundreds of thousands of organic eyes.'
  }
];

export const CREATIVE_TOOLS: ToolItem[] = [
  { id: '1', name: 'Gemini', category: 'AI Model', icon: 'Sparkles', bgGradient: 'from-blue-600 to-indigo-500' },
  { id: '2', name: 'ChatGPT', category: 'AI Model', icon: 'Cpu', bgGradient: 'from-emerald-600 to-teal-500' },
  { id: '3', name: 'Midjourney', category: 'AI Model', icon: 'Image', bgGradient: 'from-purple-600 to-pink-500' },
  { id: '4', name: 'Runway', category: 'AI Model', icon: 'Video', bgGradient: 'from-violet-600 to-fuchsia-500' },
  { id: '5', name: 'Kling AI', category: 'AI Model', icon: 'Flame', bgGradient: 'from-red-600 to-amber-500' },
  { id: '6', name: 'Veo', category: 'AI Model', icon: 'Tv', bgGradient: 'from-orange-500 to-yellow-500' },
  { id: '7', name: 'Higgsfield', category: 'AI Model', icon: 'Maximize', bgGradient: 'from-yellow-600 to-amber-600' },
  { id: '8', name: 'DaVinci', category: 'Editing Tool', icon: 'Film', bgGradient: 'from-sky-600 to-blue-500' },
  { id: '9', name: 'After Effects', category: 'Editing Tool', icon: 'Layers', bgGradient: 'from-indigo-600 to-violet-500' },
  { id: '10', name: 'Premiere Pro', category: 'Editing Tool', icon: 'Sliders', bgGradient: 'from-violet-700 to-indigo-600' },
  { id: '11', name: 'Photoshop', category: 'Editing Tool', icon: 'Feather', bgGradient: 'from-blue-700 to-sky-600' }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Alessia Vande',
    role: 'Global Creative Director',
    company: 'Vanguard Luxury Swiss',
    content: 'Rohan is a magician. His ability to synthesize organic liquid gold with AI and DaVinci Resolve is unmatched. He saved us months of traditional physical simulation while generating a visual output that feels infinitely more alive.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200'
  },
  {
    id: 't2',
    name: 'Starlight Z',
    role: 'Synthwave Musician & Producer',
    company: 'Starlight Records',
    content: "Our music video hit 4 million views in 10 days solely based on Rohan's cinematic visual storytelling. The hybrid blending of our physical plates with neural prompt environments is pure, futuristic masterwork.",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200'
  },
  {
    id: 't3',
    name: 'Marcus Thorne',
    role: 'VP of Marketing',
    company: 'Savage Sport Drink',
    content: "Rohan's custom work with Veo AI and after effects gave us a commercial that instantly grabbed Gen-Z's eyes. It’s dynamic, lightning fast, and has premium spatial tracking that traditional agencies cannot replicate quickly.",
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200'
  },
  {
    id: 't4',
    name: 'Divya Sen',
    role: 'Founder',
    company: 'Vedic Loom Heritage Textiles',
    content: "Working with Rohan brought ancient handloom craftsmanship into the 21st century. The vintage Super 8mm aesthetic coupled with beautiful AI grain loops is the most emotionally moving film we have ever hosted.",
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'youtube', name: 'YouTube', url: 'https://youtube.com', icon: 'Youtube' },
  { id: 'instagram', name: 'Instagram', url: 'https://instagram.com', icon: 'Instagram' },
  { id: 'linkedin', name: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin' },
  { id: 'behance', name: 'Behance', url: 'https://behance.net', icon: 'Globe' },
  { id: 'whatsapp', name: 'WhatsApp', url: 'https://whatsapp.com', icon: 'MessageCircle' },
  { id: 'email', name: 'Email', url: 'mailto:rohanspandit9999@gmail.com', icon: 'Mail' }
];
