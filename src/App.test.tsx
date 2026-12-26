import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import App from './App'
import { articles, author, categories } from './content/blog'

beforeEach(() => {
  // O jsdom não implementa a rolagem até uma âncora.
  Element.prototype.scrollIntoView = vi.fn()
})

afterEach(() => {
  cleanup()
  window.history.replaceState(null, '', '/')
  document.title = ''
  Reflect.deleteProperty(Element.prototype, 'scrollIntoView')
})

it('apresenta o autor e os links dos artigos recentes', () => {
  render(<App />)
  expect(screen.getByText(`Blog de ${author.name}`)).toBeDefined()
  const list = within(screen.getByRole('region', { name: 'Artigos recentes' }))
  expect(list.getAllByRole('link')).toHaveLength(articles.length)
  for (const article of articles) {
    const link = list.getByRole('link', { name: article.title })
    expect(link.getAttribute('href')).toBe(`#artigo/${article.slug}`)
  }
})

it.each(categories)('abre o artigo mais recente de $name pela categoria', async ({ name }) => {
  const latest = articles.filter(article => article.category === name)
    .sort((a, b) => b.date.localeCompare(a.date))[0]
  render(<App />)
  const topics = within(screen.getByRole('region', { name: 'Categorias' }))
  fireEvent.click(topics.getByRole('link', { name: `${name} — Ler ${latest.title}` }))
  await screen.findByRole('heading', { level: 1, name: latest.title })
  expect(window.location.hash).toBe(`#artigo/${latest.slug}`)
})

it('abre o Markdown pela lista e retorna aos artigos', async () => {
  render(<App />)
  const title = 'RAG na prática: como escolher o contexto certo'
  fireEvent.click(screen.getByRole('link', { name: title }))
  await screen.findByRole('heading', { level: 1, name: title })
  expect(window.location.hash).toBe('#artigo/contexto-no-rag')
  const reader = within(screen.getByRole('article'))
  reader.getByRole('heading', { level: 2, name: 'Antes de mudar o prompt' })
  reader.getByText('Eu começaria com três perguntas.', { selector: 'p' })
  const questions = within(reader.getByRole('list'))
  expect(questions.getAllByRole('listitem')).toHaveLength(3)
  questions.getByText('A instrução explica o que fazer quando as fontes discordam?', { selector: 'li' })

  fireEvent.click(reader.getByRole('link', { name: 'Voltar aos artigos' }))
  const list = await screen.findByRole('region', { name: 'Artigos recentes' })
  expect(window.location.hash).toBe('#artigos')
  expect(document.activeElement).toBe(list)
  within(list).getByRole('link', { name: title })
})

it('abre um link direto e identifica o artigo no título da aba', () => {
  window.history.replaceState(null, '', '/#artigo/decisoes-de-arquitetura')
  render(<App />)
  const title = 'Como registrar decisões de arquitetura com ADRs'
  screen.getByRole('heading', { level: 1, name: title })
  expect(document.title).toBe(`${title} | Frota AI Lab`)
})

export function useInvalid(enabled: boolean) { if (enabled) useState(0) }
