import userEvent from '@testing-library/user-event'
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
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  localStorage.clear()
  delete document.documentElement.dataset.theme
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

const themeKey = 'frota-ai-lab.theme'
const theme = () => document.documentElement.dataset.theme
const toggle = (target: string) => screen.getByRole('button', { name: 'Ativar tema ' + target })

function systemTheme(dark: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: dark && query === '(prefers-color-scheme: dark)',
  }))
}

it.each([true, false])('segue o sistema sem salvar a preferência (escuro: %s)', dark => {
  systemTheme(dark)
  render(<App />)
  expect(theme()).toBe(dark ? 'dark' : 'light')
  expect(localStorage.getItem(themeKey)).toBeNull()
})

it('ignora valores inválidos e assume claro sem matchMedia', () => {
  localStorage.setItem(themeKey, 'inválido')
  systemTheme(true)
  render(<App />).unmount()
  expect(theme()).toBe('dark')
  vi.stubGlobal('matchMedia', undefined)
  render(<App />)
  expect(theme()).toBe('light')
  expect(localStorage.getItem(themeKey)).toBe('inválido')
})

it.each([true, false])('prioriza a escolha ao reabrir um artigo (sistema escuro: %s)', dark => {
  systemTheme(dark)
  const app = render(<App />)
  const expected = dark ? 'light' : 'dark'
  fireEvent.click(toggle(dark ? 'claro' : 'escuro'))
  expect(localStorage.getItem(themeKey)).toBe(expected)
  app.unmount()
  window.history.replaceState(null, '', '#artigo/contexto-no-rag')
  render(<App />)
  expect(theme()).toBe(expected)
  fireEvent.click(toggle(dark ? 'escuro' : 'claro'))
  expect(theme()).toBe(dark ? 'dark' : 'light')
  expect(window.location.hash).toBe('#artigo/contexto-no-rag')
})

it.each(['getItem', 'setItem'] as const)('mantém o tema durante a navegação se %s falhar', async method => {
  systemTheme(true)
  vi.spyOn(Storage.prototype, method).mockImplementation(() => { throw new Error('Bloqueado') })
  render(<App />)
  fireEvent.click(toggle('claro'))
  fireEvent.click(screen.getByRole('link', { name: articles[0].title }))
  await screen.findByRole('article')
  expect(theme()).toBe('light')
})

it('alterna com Enter e Espaço e conserva o foco e o nome da próxima ação', async () => {
  const user = userEvent.setup()
  systemTheme(false)
  render(<App />)
  await user.tab() // Marca
  await user.tab()
  expect(document.activeElement).toBe(toggle('escuro'))
  await user.keyboard('{Enter}')
  expect(theme()).toBe('dark')
  expect(document.activeElement).toBe(toggle('claro'))
  await user.keyboard(' ')
  expect(theme()).toBe('light')
  expect(document.activeElement).toBe(toggle('escuro'))
})
