export const site = {
  name: 'Hack Club Bishkek',
  shortName: 'HC Bishkek',
  email: 'bishkek.hackclub@gmail.com',
  instagram: 'https://www.instagram.com/bishkek.hackclub/',
  instagramHandle: '@bishkek.hackclub',
  twoGis: 'https://go.2gis.com/zckSh',
  hackClub: 'https://hackclub.com/',
  joinUrl: 'https://clubs.hackclub.com/auth/member?join=YHTRE6',
  workshops: 'https://clubs.hackclub.com/workshops',
  philosophy: 'https://hackclub.com/philosophy',
  conduct: 'https://hackclub.com/conduct',
  safety: 'https://hackclub.com/safety',
  url: 'https://hack-club-bishkek.vercel.app',
  location: 'Makerspace, Bishkek, Kyrgyzstan',
} as const

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'explore', label: 'Explore' },
  { id: 'quests', label: 'Quest Log' },
  { id: 'makerspace', label: 'Makerspace' },
  { id: 'faq', label: 'FAQ' },
] as const

export type PillarIcon = 'hammer' | 'book' | 'players' | 'star'

export const pillars: Array<{
  number: string
  title: string
  description: string
  icon: PillarIcon
  accent: 'red' | 'mint' | 'blue' | 'yellow'
}> = [
  {
    number: '01',
    title: 'Build things',
    description: 'Make websites, apps, games, bots and whatever else you can imagine.',
    icon: 'hammer',
    accent: 'red',
  },
  {
    number: '02',
    title: 'Learn by doing',
    description: "Figure out technology while you're building — not before you're allowed to start.",
    icon: 'book',
    accent: 'mint',
  },
  {
    number: '03',
    title: 'Build together',
    description: 'Share ideas, ask questions, help someone else and get help when you are stuck.',
    icon: 'players',
    accent: 'blue',
  },
  {
    number: '04',
    title: 'Be creative',
    description: 'Programming is only one direction. Experiment with design, electronics and technology.',
    icon: 'star',
    accent: 'yellow',
  },
]

export type PathArt = 'web' | 'game' | 'ai' | 'hardware' | 'creative' | 'wildcard'
export type PathAccent = 'red' | 'orange' | 'yellow' | 'mint' | 'blue' | 'purple'

export type Path = {
  id: string
  number: string
  title: string
  description: string
  tags: string[]
  art: PathArt
  accent: PathAccent
  detail: string
}

export const paths: Path[] = [
  {
    id: 'web',
    number: '01',
    title: 'Web development',
    description: 'Websites, web apps, frontend and backend.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    art: 'web',
    accent: 'red',
    detail: 'Build a page, a tool or a whole app. Start with something small you would actually use.',
  },
  {
    id: 'game',
    number: '02',
    title: 'Game development',
    description: 'Games, game mechanics and interactive experiences.',
    tags: ['Game design', 'Physics', 'Sound'],
    art: 'game',
    accent: 'orange',
    detail: 'Make a playable idea, tune the jump, break the rules and watch people try it.',
  },
  {
    id: 'ai',
    number: '03',
    title: 'Artificial intelligence',
    description: 'AI experiments, chatbots, machine learning and automation.',
    tags: ['Python', 'ML', 'APIs'],
    art: 'ai',
    accent: 'yellow',
    detail: 'Teach a computer to spot a pattern, answer a question or help with something tedious.',
  },
  {
    id: 'hardware',
    number: '04',
    title: 'Hardware & robotics',
    description: 'Electronics, microcontrollers, sensors and physical computing.',
    tags: ['Circuits', 'Sensors', 'Robots'],
    art: 'hardware',
    accent: 'mint',
    detail: 'Make something that blinks, moves, senses the room or talks to your computer.',
  },
  {
    id: 'creative',
    number: '05',
    title: 'Creative technology',
    description: 'Creative coding, digital art, simulations and experimental projects.',
    tags: ['Canvas', 'Design', 'Sound'],
    art: 'creative',
    accent: 'blue',
    detail: 'Use code as a paintbrush: generative posters, tiny worlds, visuals that react to you.',
  },
  {
    id: 'wildcard',
    number: '06',
    title: 'Your own ideas',
    description: 'Have something completely different in mind? Build it.',
    tags: ['Anything', 'Your rules', '???'],
    art: 'wildcard',
    accent: 'purple',
    detail: 'There is no correct level. Bring the weird idea and we will help you find a first step.',
  },
]

export const quests = [
  {
    number: '01',
    title: 'Enter the world',
    description: 'Meet the community, the space and the other makers.',
    detail:
      "Say hi, look around and ask what people are building. There's no interview and no perfect first sentence.",
    xp: 50,
    color: 'red',
  },
  {
    number: '02',
    title: 'Find your idea',
    description: 'Pick an interesting problem or invent your own project.',
    detail:
      'Start small: a tool you wish existed, a game you want to play, a thing you want to understand.',
    xp: 150,
    color: 'orange',
  },
  {
    number: '03',
    title: 'Start building',
    description: 'Write code, experiment, try different approaches and learn new tech.',
    detail:
      'Make the first version ugly and working. Progress beats perfection, and the first step is the whole point.',
    xp: 400,
    color: 'yellow',
  },
  {
    number: '04',
    title: 'Debug & improve',
    description: 'Find bugs, get help and make your work better.',
    detail:
      "Stuck? That's normal. Ask around, pair up and turn the error message into a clue.",
    xp: 250,
    color: 'mint',
  },
  {
    number: '05',
    title: 'Show what you made',
    description: 'Demo the result, share what you learned and decide what is next.',
    detail:
      'Show it to the room, post it online or teach someone else. Then start the next strange thing.',
    xp: 500,
    color: 'purple',
  },
] as const

export type Project = {
  name: string
  description: string
  technologies: string[]
  image?: string
  githubUrl?: string
  demoUrl?: string
}

/**
 * Real, shipped local projects belong here.
 * Keep this array empty until organizers have real projects to show.
 * Any optional field that is missing (image, githubUrl, demoUrl) is hidden by the UI.
 */
export const projects: Project[] = []

export type WorkshopArt = 'boba' | 'bakebuild' | 'swirl' | 'snek'

export type Workshop = {
  id: string
  title: string
  pitch: string
  type: string
  level?: string
  duration: string
  website: string
  logo: string
  art: WorkshopArt
  backgroundColor: string
  accentColor: string
}

/**
 * The first four featured workshops from Hack Club's official club catalog
 * (sortOrder 0–3): https://clubs.hackclub.com/workshops
 * Workshop programs and artwork belong to Hack Club.
 */
export const workshops: Workshop[] = [
  {
    id: 'boba-drops',
    title: 'Boba Drops',
    pitch: 'Build your first HTML + CSS static site.',
    type: 'Web Dev',
    level: 'Beginner',
    duration: '~1 hr',
    website: 'https://boba.hackclub.com',
    logo: '/workshops/boba-drops.svg',
    art: 'boba',
    backgroundColor: '#000000',
    accentColor: '#e2a567',
  },
  {
    id: 'bakebuild',
    title: 'BakeBuild',
    pitch: 'Create your own cookie cutter in CAD and get it shipped to you.',
    type: 'CAD',
    level: 'Beginner',
    duration: '~1 hr',
    website: 'https://bakebuild.hackclub.com',
    logo: '/workshops/bakebuild.webp',
    art: 'bakebuild',
    backgroundColor: '#77a0c1',
    accentColor: '#4a301d',
  },
  {
    id: 'swirl',
    title: 'Swirl',
    pitch: 'Learn new concepts and build out your static website.',
    type: 'Web Dev',
    level: 'Intermediate',
    duration: '~2 hrs',
    website: 'https://swirl.hackclub.com',
    logo: '/workshops/swirl.webp',
    art: 'swirl',
    backgroundColor: '#d0a4ff',
    accentColor: '#ec3750',
  },
  {
    id: 'snek',
    title: 'Snek',
    pitch: 'Learn Pygame and get prizesss.',
    type: 'Game Dev',
    duration: '2–3 hrs',
    website: 'https://snek.hackclub.com',
    logo: '/workshops/snek.webp',
    art: 'snek',
    backgroundColor: '#9bbba8',
    accentColor: '#1f5b43',
  },
]

export const makerFeatures = [
  {
    title: 'Meet',
    description: 'A place to find your people, swap ideas and start something together.',
    icon: 'meet',
  },
  {
    title: 'Make',
    description: 'A place to turn a sketch, a question or a weird thought into a real thing.',
    icon: 'make',
  },
  {
    title: 'Share',
    description: 'A place to show what you built, explain how it works and learn from the room.',
    icon: 'share',
  },
] as const

export const faqs = [
  {
    question: 'Do I need programming experience?',
    answer: 'No. You can start even if you have never written a line of code.',
  },
  {
    question: 'What can I create?',
    answer:
      'Websites, applications, games, bots, AI experiments, hardware projects and much more. Your imagination is the starting point.',
  },
  {
    question: 'Is Hack Club a programming school?',
    answer:
      'No. Hack Club is a community built around creating projects, learning by doing and helping one another. It is not a paid course, tutoring center or bootcamp.',
  },
  {
    question: 'Where are you located?',
    answer:
      'We are opening in a Makerspace in Bishkek, Kyrgyzstan. Check our 2GIS location for directions.',
    link: { href: site.twoGis, label: 'Open 2GIS' },
  },
  {
    question: 'When do meetings start?',
    answer:
      'Opening and meeting schedule details will be announced on our Instagram. Follow along for the latest updates.',
    link: { href: site.instagram, label: 'Follow on Instagram' },
  },
  {
    question: 'How can I contact the organizers?',
    answer: `Write to us at ${site.email} or send us a message on Instagram.`,
    link: { href: `mailto:${site.email}`, label: site.email },
  },
] as const

export const footerLinks = {
  site: [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Explore', id: 'explore' },
    { label: 'Makerspace', id: 'makerspace' },
    { label: 'Workshops', id: 'workshops' },
  ],
  connect: [
    { label: 'Instagram ↗', href: site.instagram },
    { label: 'Email', href: `mailto:${site.email}` },
    { label: '2GIS ↗', href: site.twoGis },
  ],
  hackClub: [
    { label: 'Hack Club Global ↗', href: site.hackClub },
    { label: 'Philosophy ↗', href: site.philosophy },
    { label: 'Code of Conduct ↗', href: site.conduct },
    { label: 'Safety ↗', href: site.safety },
  ],
} as const