import { Cpu, Globe, Headphones, LayoutDashboard, type LucideIcon } from 'lucide-react'

interface Service {
  id: number
  title: string
  description: string
  icon: LucideIcon
  image: string
}

export const services: Service[] = [
  {
    id: 1,
    title: 'Desenvolvimento de sites',
    description: 'Crio sites institucionais, portfólios e landing pages com design responsivo e otimização para buscas.',
    icon: Globe,
    image: '/site-florenzi-gelato.webp',
  },
  {
    id: 2,
    title: 'Sistemas web',
    description: 'Crio painéis de gestão e formulários sob medida. Integro seu sistema a outros serviços via API.',
    icon: LayoutDashboard,
    image: '/sistemas.webp',
  },
  {
    id: 3,
    title: 'Manutenção de computadores',
    description: 'Faço diagnóstico, limpeza e formatação. Também monto computadores e troco componentes.',
    icon: Cpu,
    image: '/manutencao.webp',
  },
  {
    id: 4,
    title: 'Suporte técnico',
    description: 'Instalo programas, configuro sistemas e resolvo problemas técnicos à distância ou presencialmente.',
    icon: Headphones,
    image: '/suporte.webp',
  },
]
