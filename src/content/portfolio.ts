export type ProjectKind = 'Projeto próprio' | 'Experimental' | 'Estudo';
export type ProjectPresentation = 'web' | 'mobile' | 'tool' | 'study';

export interface Project { id: string; kind: ProjectKind; presentation: ProjectPresentation; title: string; description: string; technologies: string[]; }
export interface Certification { title: string; platform: 'OutSystems 11' | 'ODC' | 'Plataforma a validar'; issuerLabel: string; verificationLabel: string; }
export interface SkillGroup { title: string; marker: string; featured?: boolean; items: string[]; }
export interface TimelineEntry { label: string; title: string; detail: string; }

export const projects: Project[] = [
  { id: 'ponto-certo', kind: 'Projeto próprio', presentation: 'web', title: 'Ponto Certo', description: 'SaaS de ponto e RH — detalhes, situação e publicação a validar.', technologies: ['React', 'Express', 'Prisma', 'PostgreSQL'] },
  { id: 'between-us', kind: 'Projeto próprio', presentation: 'mobile', title: 'Between Us', description: 'Aplicativo mobile — escopo, evolução e disponibilidade a validar.', technologies: ['React Native', 'Expo', 'Mobile'] },
  { id: 'mobile-studio', kind: 'Experimental', presentation: 'tool', title: 'Mobile Studio', description: 'Estudo experimental inspirado em ferramentas low-code; não representa produto finalizado.', technologies: ['Exploração low-code', 'Mobile', 'Prototipagem'] },
  { id: 'cardiolife', kind: 'Estudo', presentation: 'study', title: 'CardioLife', description: 'Estudo de interface mobile, apresentado como exploração de produto.', technologies: ['ODC', 'Mobile', 'UI'] },
];
export const skillGroups: SkillGroup[] = [
  { title: 'Ecossistema OutSystems', marker: 'OS', featured: true, items: ['OutSystems 11', 'ODC', 'Reactive Web', 'Mobile'] },
  { title: 'Web e mobile', marker: 'WM', items: ['JavaScript', 'TypeScript', 'React', 'HTML & CSS'] },
  { title: 'Integrações e segurança', marker: 'IS', items: ['Integrações REST', 'APIs', 'Performance', 'Segurança'] },
  { title: 'Engenharia de entrega', marker: 'EN', items: ['SQL', 'Git', 'Code review', 'Qualidade de software'] },
];
export const certifications: Certification[] = [
  { title: 'Associate Reactive Developer', platform: 'OutSystems 11', issuerLabel: 'Emissor em validação', verificationLabel: 'Link de verificação pendente' },
  { title: 'Associate Developer', platform: 'ODC', issuerLabel: 'Emissor em validação', verificationLabel: 'Link de verificação pendente' },
  { title: 'Mobile Developer Specialist', platform: 'Plataforma a validar', issuerLabel: 'Emissor em validação', verificationLabel: 'Link de verificação pendente' },
  { title: 'Security Specialist', platform: 'Plataforma a validar', issuerLabel: 'Emissor em validação', verificationLabel: 'Link de verificação pendente' },
];
export const timelineEntries: TimelineEntry[] = [
  { label: 'Marco 01 · em validação', title: 'Experiência profissional', detail: 'Empresa, cargo, período, contribuição e tecnologias serão inseridos após confirmação.' },
  { label: 'Marco 02 · em validação', title: 'Próximo marco', detail: 'Empresa, cargo, período, contribuição e tecnologias serão inseridos após confirmação.' },
  { label: 'Marco 03 · em validação', title: 'Formação', detail: 'Curso, instituição e conclusão serão inseridos somente após autorização.' },
];
