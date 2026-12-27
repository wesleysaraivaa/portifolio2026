import type { IconType } from '@icons-pack/react-simple-icons'
import SiCss from '@icons-pack/react-simple-icons/icons/SiCss'
import SiExpress from '@icons-pack/react-simple-icons/icons/SiExpress'
import SiFigma from '@icons-pack/react-simple-icons/icons/SiFigma'
import SiGit from '@icons-pack/react-simple-icons/icons/SiGit'
import SiGithub from '@icons-pack/react-simple-icons/icons/SiGithub'
import SiHtml5 from '@icons-pack/react-simple-icons/icons/SiHtml5'
import SiJavascript from '@icons-pack/react-simple-icons/icons/SiJavascript'
import SiNextdotjs from '@icons-pack/react-simple-icons/icons/SiNextdotjs'
import SiNodedotjs from '@icons-pack/react-simple-icons/icons/SiNodedotjs'
import SiPostgresql from '@icons-pack/react-simple-icons/icons/SiPostgresql'
import SiReact from '@icons-pack/react-simple-icons/icons/SiReact'
import SiSupabase from '@icons-pack/react-simple-icons/icons/SiSupabase'
import SiTailwindcss from '@icons-pack/react-simple-icons/icons/SiTailwindcss'
import SiTypescript from '@icons-pack/react-simple-icons/icons/SiTypescript'
import SiVite from '@icons-pack/react-simple-icons/icons/SiVite'
import {
  ArrowUpFromLine, Blocks, BookOpen, CircuitBoard, CodeXml, Cpu, Database, DatabaseZap,
  Gauge, Handshake, HardDrive, HardDriveDownload, Headset, MessagesSquare, MonitorSmartphone,
  Network, Puzzle, RefreshCw, ScanSearch, Server, Settings2, ShieldCheck, SquareTerminal,
  UsersRound, Workflow, Wrench, type LucideIcon,
} from 'lucide-react'

interface Skill {
  label: string
  icon: IconType | LucideIcon
  color?: string
}

interface SkillCategory {
  id: string
  label: string
  icon: LucideIcon
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Front-end',
    icon: CodeXml,
    skills: [
      { label: 'HTML', icon: SiHtml5, color: 'default' },
      { label: 'CSS', icon: SiCss, color: '#8c80ff' },
      { label: 'JavaScript', icon: SiJavascript, color: 'default' },
      { label: 'TypeScript', icon: SiTypescript, color: '#529cf0' },
      { label: 'React', icon: SiReact, color: 'default' },
      { label: 'Next.js', icon: SiNextdotjs, color: '#eff2f7' },
      { label: 'Tailwind CSS', icon: SiTailwindcss, color: 'default' },
      { label: 'Responsividade', icon: MonitorSmartphone },
    ],
  },
  {
    id: 'backend',
    label: 'Back-end',
    icon: Server,
    skills: [
      { label: 'Node.js', icon: SiNodedotjs, color: 'default' },
      { label: 'Express', icon: SiExpress, color: '#eff2f7' },
      { label: 'APIs REST', icon: Network },
      { label: 'Lógica de programação', icon: Workflow },
    ],
  },
  {
    id: 'database',
    label: 'Banco de dados',
    icon: Database,
    skills: [
      { label: 'PostgreSQL', icon: SiPostgresql, color: '#76acdc' },
      { label: 'Supabase', icon: SiSupabase, color: 'default' },
      { label: 'SQL', icon: DatabaseZap },
    ],
  },
  {
    id: 'tools',
    label: 'Ferramentas',
    icon: Blocks,
    skills: [
      { label: 'Git', icon: SiGit, color: 'default' },
      { label: 'GitHub', icon: SiGithub, color: '#eff2f7' },
      { label: 'VS Code', icon: SquareTerminal },
      { label: 'Vite', icon: SiVite, color: '#b299ff' },
      { label: 'Figma', icon: SiFigma, color: '#f19980' },
    ],
  },
  {
    id: 'support',
    label: 'Suporte técnico',
    icon: Cpu,
    skills: [
      { label: 'Diagnóstico', icon: ScanSearch },
      { label: 'Manutenção preventiva', icon: ShieldCheck },
      { label: 'Manutenção corretiva', icon: Wrench },
      { label: 'Formatação', icon: HardDrive },
      { label: 'Instalação', icon: HardDriveDownload },
      { label: 'Configuração', icon: Settings2 },
      { label: 'Montagem', icon: CircuitBoard },
      { label: 'Upgrade', icon: ArrowUpFromLine },
      { label: 'Otimização', icon: Gauge },
    ],
  },
  {
    id: 'soft',
    label: 'Soft skills',
    icon: Handshake,
    skills: [
      { label: 'Trabalho em equipe', icon: UsersRound },
      { label: 'Adaptabilidade', icon: RefreshCw },
      { label: 'Comunicação', icon: MessagesSquare },
      { label: 'Atendimento', icon: Headset },
      { label: 'Aprendizado contínuo', icon: BookOpen },
      { label: 'Resolução de problemas', icon: Puzzle },
    ],
  },
]
