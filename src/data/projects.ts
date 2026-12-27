export interface Project {
  id: number
  title: string
  slug: string
  fullDescription: string
  image: string
  preview?: 'gameboy'
  technologies: string[]
  category: 'site' | 'sistema' | 'estudo' | 'consultoria'
  projectUrl: string
  repositoryUrl?: string
  year: number
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Passaport Ibiapaba',
    slug: 'passaport-ibiapaba',
    fullDescription: 'Site da agência de turismo de Ubajara, no Ceará, com roteiros pela Serra da Ibiapaba e acesso direto ao WhatsApp.',
    image: '/site-passaport.png',
    technologies: [
      'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'React Router',
      'GSAP', 'ScrollTrigger', 'SplitText', 'Framer Motion', 'Lucide React',
    ],
    category: 'site',
    projectUrl: 'https://passaportibiapaba.com.br/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/PassaportIbiapaba',
    year: 2023,
  },
  {
    id: 4,
    title: 'Cafeteria e Gelateria Florenzi Ubajara',
    slug: 'florenzi-gelato',
    fullDescription: 'O site apresenta o cardápio e o espaço da Florenzi, em Ubajara, com animações que acompanham a rolagem da página.',
    image: '/site-florenzi-gelato.webp',
    technologies: [
      'React', 'TypeScript', 'Tailwind CSS', 'Vite',
      'GSAP', 'ScrollTrigger', 'Lenis', 'Framer Motion',
    ],
    category: 'site',
    projectUrl: 'https://florenzi-gelato.vercel.app/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/florenzi-gelato',
    year: 2026,
  },

  {
    id: 2,
    title: 'Página Retrô de links',
    slug: 'retro-links',
    fullDescription: 'Uma página de links inspirada no Game Boy, com pixel art e botões interativos. A interface se adapta a diferentes tamanhos de tela.',
    image: '/retro-gameboy.webp',
    preview: 'gameboy',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'React Router', 'Lucide React'],
    category: 'estudo',
    projectUrl: 'https://my-links-retro-gameboy-wheat.vercel.app/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/my-links-retro-gameboy',
    year: 2026,
  },

  {
    id: 3,
    title: 'Menu de Sobremesas da UniwersoTech',
    slug: 'menu-sobremesas-uniwersoTech',
    fullDescription: 'Cardápio digital para escolher sobremesas, montar um pedido e enviá-lo diretamente pelo WhatsApp.',
    image: '/site-menu.png',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Font Awesome', 'Toastify'],
    category: 'estudo',
    projectUrl: 'https://menu-sobremesa.vercel.app/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/menu-sobremesa',
    year: 2024,
  },

  {
    id: 5,
    title: 'Landing Page de Filmes',
    slug: 'landing-page-filmes',
    fullDescription: 'Catálogo com busca e detalhes dos filmes em cartaz, populares e mais bem avaliados, usando dados do The Movie Database.',
    image: '/api-filmes.png',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite', 'Axios', 'TMDB API'],
    category: 'estudo',
    projectUrl: 'https://movies-neon-seven.vercel.app/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/movies',
    year: 2022,
  },

  {
    id: 6,
    title: 'Jeri Life Tour',
    slug: 'jeri-life-tur',
    fullDescription: 'Site de turismo em Jericoacoara com galeria de fotos, localização e agendamento de passeios pelo WhatsApp.',
    image: '/site-jeri-life-tur.webp',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Font Awesome'],
    category: 'site',
    projectUrl: 'https://jeri-life-tur.vercel.app/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/jeriLifeTur',
    year: 2026,
  },

  {
    id: 7,
    title: 'Consulta de CNPJ',
    slug: 'consulta-cnpj',
    fullDescription: 'Consulta de empresas pela BrasilAPI. Ao informar o CNPJ, o usuário vê a razão social, o endereço e a situação cadastral.',
    image: '/api-brasilApi.png',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite', 'Axios', 'BrasilAPI'],
    category: 'sistema',
    projectUrl: 'https://consultar-cnpj-3dih.vercel.app/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/consultar-cnpj',
    year: 2023,
  },

  {
    id: 8,
    title: 'Alô Guincho',
    slug: 'allo-guincho',
    fullDescription: 'Site para solicitar guincho em São Paulo. O visitante pode conferir os serviços e entrar em contato por telefone ou WhatsApp.',
    image: '/site-guincho.webp',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Radix UI', 'Lucide React'],
    category: 'site',
    projectUrl: 'https://www.alloguincho.com.br/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/allo-guincho',
    year: 2026,
  },

  {
    id: 9,
    title: 'Dra. Elaine Rute Araújo',
    slug: 'dra-elaine-rute',
    fullDescription: 'Página da advogada Elaine Rute Araújo com as áreas de atuação do escritório, os serviços jurídicos e os canais de contato.',
    image: '/site-dra-elaine-rute.png',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'React Router', 'Lucide React'],
    category: 'site',
    projectUrl: 'https://elaine-rute-landing-page.vercel.app/',
    repositoryUrl: 'https://github.com/wesleysaraivaa/elaine-rute-landing-page',
    year: 2023,
  },
]

export const projectCategories = [
  { value: 'todos', label: 'Todos' },
  { value: 'site', label: 'Sites' },
  { value: 'sistema', label: 'Sistemas' },
  { value: 'estudo', label: 'Estudos' },
  { value: 'consultoria', label: 'Consultorias' },
] as const
