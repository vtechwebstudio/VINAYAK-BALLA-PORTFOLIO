import {
  Briefcase,
  Code2,
  Layers,
  Link2,
  Mail,
  Smartphone,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export const profile = {
  name: 'VINAYAK BALLA',
  title: 'Full Stack Developer | AI Integration Developer',
  email: 'vinayakballa3118@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vinayak-balla-1b6569344',
  github: 'https://github.com/vtechwebstudio',
  intro:
    'I build modern, responsive web applications and integrate intelligent AI-powered solutions to solve real-world problems.',
}

export const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Contact', id: 'contact' },
]

export const socialLinks: {
  label: string
  href: string
  icon: LucideIcon
}[] = [
  { label: 'GitHub', href: profile.github, icon: Code2 },
  { label: 'LinkedIn', href: profile.linkedin, icon: Link2 },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
]

export const skillGroups: {
  title: string
  context: string
  icon: LucideIcon
  skills: string[]
}[] = [
  {
    title: 'Frontend',
    context: 'Used to build this portfolio',
    icon: Code2,
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Interface',
    context: 'Interaction and visual tools',
    icon: Layers,
    skills: ['Framer Motion', 'Lucide React', 'Responsive UI'],
  },
  {
    title: 'Development',
    context: 'Build tooling used here',
    icon: Wrench,
    skills: ['Vite', 'npm'],
  },
]

export const projects = [
  {
    name: 'AURELIA Fine Dining',
    description:
      'Responsive full-stack Next.js restaurant website featuring an interactive menu, table reservations, an admin dashboard with authentication, Supabase database and authentication, and validated API routes.',
    sourceUrl: 'https://github.com/vtechwebstudio/AURELIA-FINE-DINING',
    liveUrl: 'https://aurelia-fine-dining-seven.vercel.app',
    index: '01',
  },
  {
    name: 'Haven Estates',
    sourceUrl: `${profile.github}/HAVEN-ESTATE`,
    liveUrl: 'https://haven-estate-sigma.vercel.app',
    index: '02',
  },
  {
    name: 'LeadPilot AI',
    sourceUrl: `${profile.github}/LEADPILOT-AI`,
    liveUrl: 'https://leadpilot-ai-ashen.vercel.app',
    index: '03',
  },
]

export const services: {
  title: string
  description: string
  icon: LucideIcon
  number: string
}[] = [
  {
    title: 'Full Stack Web Development',
    description:
      'Thoughtful web experiences planned across the interface, application logic, and data layers.',
    icon: Code2,
    number: '01',
  },
  {
    title: 'Responsive Website Development',
    description:
      'Clear, adaptable layouts designed to feel considered on phones, tablets, and desktops.',
    icon: Smartphone,
    number: '02',
  },
  {
    title: 'AI Integration',
    description:
      'Useful AI capabilities connected to product workflows with care for the user experience.',
    icon: Sparkles,
    number: '03',
  },
  {
    title: 'Business Website Development',
    description:
      'Professional web foundations that help a business explain its offer and make the next step clear.',
    icon: Briefcase,
    number: '04',
  },
  {
    title: 'Modern Web Applications',
    description:
      'Modern, maintainable application interfaces shaped around real needs and practical use.',
    icon: Layers,
    number: '05',
  },
]
