import network from '../assets/rede.webp'
import blocks from '../assets/blocos.webp'
import circuit from '../assets/circuito.webp'
import rag from './articles/contexto-no-rag.md?raw'
import architecture from './articles/decisoes-de-arquitetura.md?raw'
import automation from './articles/triagem-com-ia.md?raw'

export const author = {
  name: 'Adriano Frota',
  introduction: 'Exploro como aplicar inteligência artificial generativa e automação no dia a dia da engenharia de software.',
  bio: 'Sou Adriano Frota e escrevo sobre arquitetura de soluções e engenharia de software. No Frota AI Lab, exploro como aplicar IA generativa a problemas do dia a dia de quem projeta e desenvolve sistemas.',
  lab: 'O próprio blog é um dos experimentos. Aqui, testo como trabalhar com agentes de desenvolvimento a partir de especificações, critérios de aceite e revisão humana.',
}

export const categories = [
  { name: 'GenAI', icon: 'brain', description: 'LLMs, RAG e agentes de IA' },
  { name: 'Arquitetura', icon: 'layers', description: 'Soluções, cloud e sistemas' },
  { name: 'Automação', icon: 'workflow', description: 'Fluxos e integrações com IA' },
] as const

export type Article = {
  slug: string
  title: string
  summary: string
  category: (typeof categories)[number]['name']
  date: string
  cover: string
  body: string
}

export const articles: Article[] = [
  {
    slug: 'contexto-no-rag',
    title: 'RAG na prática: como escolher o contexto certo',
    summary: 'Um teste simples para descobrir por que um assistente erra mesmo quando a resposta está na documentação.',
    category: 'GenAI',
    date: '2026-12-25',
    cover: network,
    body: rag,
  },
  {
    slug: 'decisoes-de-arquitetura',
    title: 'Como registrar decisões de arquitetura com ADRs',
    summary: 'O que vale a pena guardar sobre uma escolha técnica para que a próxima pessoa entenda o projeto.',
    category: 'Arquitetura',
    date: '2026-12-18',
    cover: blocks,
    body: architecture,
  },
  {
    slug: 'triagem-com-ia',
    title: 'Automação com IA: da triagem à revisão humana',
    summary: 'Como desenhar um fluxo de classificação de chamados que sabe quando pedir ajuda.',
    category: 'Automação',
    date: '2026-12-11',
    cover: circuit,
    body: automation,
  },
]
