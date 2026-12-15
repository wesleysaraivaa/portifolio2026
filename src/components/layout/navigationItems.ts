interface Destination {
  href: string
  label: string
  children?: Destination[]
}

export const navigationItems: Destination[] = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre', children: [
    { href: '#habilidades', label: 'Habilidades' },
    { href: '#formacao', label: 'Formação' },
    { href: '#trajetoria', label: 'Trajetória' },
  ] },
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#processo', label: 'Processo', children: [
    { href: '#diferenciais', label: 'Mais do que código' },
  ] },
  { href: '#contato', label: 'Contato' },
]
