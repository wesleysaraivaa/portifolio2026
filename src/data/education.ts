export interface Education {
  id: number
  degree: string
  institution: string
  period: string
  type: string
  description: string
}

export const educations: Education[] = [
  {
    id: 1,
    degree: 'Análise e Desenvolvimento de Sistemas',
    institution: 'Anhanguera Educacional',
    period: '2018 – 2021',
    type: 'Tecnólogo',
    description: 'Formação superior em tecnologia com foco em desenvolvimento de software, banco de dados, engenharia de sistemas e metodologias ágeis.',
  },
  {
    id: 2,
    degree: 'Técnico em Informática',
    institution: 'EEEP Governador Waldemar de Alcântara',
    period: '2009 – 2011',
    type: 'Curso Técnico',
    description: 'Formação técnica integrada ao ensino médio com foco em hardware, software, redes de computadores e fundamentos da programação.',
  },
]
