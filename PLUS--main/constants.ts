import { type Article, type NavLinkItem, type Artwork, type ArtistProfile, type Exhibition } from './types';

export const NAV_LINKS: NavLinkItem[] = [
  { name: 'Artists', path: '/artists' },
  { name: 'Exhibitions', path: '/exhibitions' },
  { name: 'Interviews', path: '/interviews' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Shop', path: '/shop' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

export const MOCK_NEWS: Article[] = [
  {
    id: 1,
    artist: 'Anya Volkov',
    title: 'Deconstructing Pixels: The Digital Ghost',
    date: 'OCT 24, 2023',
    imageUrl: 'https://picsum.photos/seed/anya/800/600',
    content: `
Anya Volkov sits across from me, a whirlwind of calm in her chaotic studio. Her work, a blend of glitch art and classical portraiture, challenges the very fabric of digital identity. "We live in a simulation," she states, not with the tone of a conspiracy theorist, but of a seasoned philosopher. "My work is about finding the soul in the machine, the ghost in the code. When a pixel glitches, is it an error, or is it the machine trying to express something? I believe it's the latter." She points to a large canvas, a distorted face staring back. "This is 'Echo-07'. I fed an AI thousands of my family photos, and then I intentionally corrupted the data. What you see is not a portrait of a person, but a portrait of a memory, fractured and beautiful. The digital realm isn't just a tool; it's a new dimension of human experience, complete with its own artifacts, its own archaeology. I'm just an archaeologist digging through the ruins of yesterday's data." We discuss her process, a meticulous dance between deliberate creation and surrendering to the randomness of digital decay. "It's a collaboration," she concludes. "Between me and the algorithm. We're both artists."
    `,
  },
  {
    id: 2,
    artist: 'Javier Rojas',
    title: 'Concrete Jungles & Brutalist Dreams',
    date: 'SEP 15, 2023',
    imageUrl: 'https://picsum.photos/seed/javier/800/600',
    content: `
Javier Rojas works with concrete and rebar, but his sculptures feel more alive than most floral paintings. His studio is an open-air warehouse, a testament to the scale of his ambition. "Brutalism is misunderstood," he says, wiping dust from his hands. "People see coldness, I see honesty. A building that shows its structure, its bones, is being truthful. I try to bring that same truth to a human scale." His sculptures are monumental, yet intimate. Twisting forms that evoke both urban decay and organic growth. "I'm inspired by the city as a living organism. The way a crack in the pavement resembles a vein. The way an abandoned building becomes a sanctuary for new life. It's about the tension between order and chaos, creation and decay." He gestures towards a massive piece, 'Metropolis Heart'. "This is my ode to the city. It's heavy, it's unforgiving, but if you look closely, you can see the light passing through the gaps. There's always hope, even in the harshest environments. My art isn't meant to be pretty. It's meant to be real."
    `,
  },
  {
    id: 3,
    artist: 'Kenji Tanaka',
    title: 'The Silent Wavelength: Sculpting Sound',
    date: 'AUG 02, 2023',
    imageUrl: 'https://picsum.photos/seed/kenji/800/600',
    content: `
Kenji Tanaka doesn't paint with colors; he sculpts with silence and sound. His installations are immersive experiences, using transducers, water, and light to visualize audio frequencies. Walking into his exhibition is like stepping into another dimension. "Sound is ephemeral, but its impact is permanent," he explains softly. "I wanted to give it a physical form, to let people see what they hear." In his piece 'Resonance', a low hum vibrates a shallow pool of water, creating intricate, ever-changing patterns projected onto the ceiling. "This is the sound of the earth's rotation, sped up thousands of times. It's a sound we can't hear, but it's always there. My work is about listening to the unseen, the unheard." He believes that in our hyper-visual world, we have forgotten the power of sound. "It's the most primal sense. A single frequency can change your mood, your heart rate. By making it visible, I hope people will start to listen more carefully, not just with their ears, but with their whole bodies. Art should be a total sensory experience."
    `,
  },
];


export const GALLERY_ARTWORKS: Artwork[] = [
  { id: 1, title: 'Glitch Study #1', artist: 'Anya Volkov', imageUrl: 'https://picsum.photos/seed/art1/600/800' },
  { id: 2, title: 'Urban Form #5', artist: 'Javier Rojas', imageUrl: 'https://picsum.photos/seed/art2/800/600' },
  { id: 3, title: 'Waveform', artist: 'Kenji Tanaka', imageUrl: 'https://picsum.photos/seed/art3/600/800' },
  { id: 4, title: 'Digital Relic #5', artist: 'Anya Volkov', imageUrl: 'https://picsum.photos/seed/art4/800/600' },
  { id: 5, title: 'Brutalist Form IV', artist: 'Javier Rojas', imageUrl: 'https://picsum.photos/seed/art5/600/800' },
  { id: 6, title: 'Resonance II', artist: 'Kenji Tanaka', imageUrl: 'https://picsum.photos/seed/art6/800/600' },
  { id: 7, title: 'Echo-09', artist: 'Anya Volkov', imageUrl: 'https://picsum.photos/seed/art7/600/800' },
  { id: 8, title: 'Concrete Heartbeat', artist: 'Javier Rojas', imageUrl: 'https://picsum.photos/seed/art8/800/600' },
];

export const MOCK_ARTISTS: ArtistProfile[] = [
  {
    id: 1,
    name: 'Anya Volkov',
    discipline: 'Digital Art, Glitch Portraiture',
    bio: 'Volkov explores the intersection of digital identity and corrupted data, creating haunting portraits from algorithmic ghosts.',
    imageUrl: 'https://picsum.photos/seed/anya-profile/800/1000',
  },
  {
    id: 2,
    name: 'Javier Rojas',
    discipline: 'Brutalist Sculpture',
    bio: 'Rojas transforms industrial materials like concrete and rebar into monumental sculptures that explore the honesty of structure and urban decay.',
    imageUrl: 'https://picsum.photos/seed/javier-profile/800/1000',
  },
  {
    id: 3,
    name: 'Kenji Tanaka',
    discipline: 'Sound & Light Installation',
    bio: 'Tanaka gives physical form to the ephemeral, sculpting with sound frequencies, light, and water to create immersive sensory experiences.',
    imageUrl: 'https://picsum.photos/seed/kenji-profile/800/1000',
  },
   {
    id: 4,
    name: 'Elena Chi',
    discipline: 'Bio-luminescent Painting',
    bio: 'Chi harnesses living organisms and natural pigments to create paintings that evolve and glow, questioning the static nature of art.',
    imageUrl: 'https://picsum.photos/seed/elena-profile/800/1000',
  },
];

export const MOCK_EXHIBITIONS: Exhibition[] = [
  {
    id: 1,
    title: 'Ephemeral Forms',
    status: 'Current',
    dateRange: 'Oct 15, 2023 - Jan 10, 2024',
    description: 'A group show exploring themes of transience and memory in the digital age. Featuring works by Anya Volkov, Kenji Tanaka, and Elena Chi.',
    imageUrl: 'https://picsum.photos/seed/exhibit1/1200/800',
  },
  {
    id: 2,
    title: 'Structure & Soul',
    status: 'Past',
    dateRange: 'Jun 01, 2023 - Sep 01, 2023',
    description: 'A solo exhibition by Javier Rojas, showcasing his most ambitious concrete sculptures that delve into the heart of brutalist architecture.',
    imageUrl: 'https://picsum.photos/seed/exhibit2/1200/800',
  },
  {
    id: 3,
    title: 'Unseen Wavelengths',
    status: 'Past',
    dateRange: 'Feb 10, 2023 - May 15, 2023',
    description: 'An immersive installation by Kenji Tanaka that visualized the silent sounds of our universe, from tectonic shifts to cosmic rays.',
    imageUrl: 'https://picsum.photos/seed/exhibit3/1200/800',
  },
];