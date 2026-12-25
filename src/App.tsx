import { useEffect, useLayoutEffect, useState } from 'react'
import { articles, author } from './content/blog'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Categories } from './components/Categories'
import { Articles } from './components/Articles'
import { Reader } from './components/Reader'
import { Icon } from './components/Icon'
import './App.css'

const year = new Date().getFullYear()

function getSection() {
  return window.location.hash.slice(1) || 'inicio'
}

export default function App() {
  const [section, setSection] = useState(getSection)
  const article = articles.find(item => section === `artigo/${item.slug}`)

  useEffect(() => {
    const navigate = () => setSection(getSection())
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useLayoutEffect(() => {
    document.title = article ? `${article.title} | Frota AI Lab` : 'Frota AI Lab | Adriano Frota'
    const target = document.getElementById(article ? 'leitura' : section)
    // A navegação nativa por âncora pode já ter levado o foco à seção.
    if (target && !target.contains(document.activeElement)) {
      target.focus({ preventScroll: true })
    }
    target?.scrollIntoView()
  }, [section, article])

  return (
    <div id="inicio" tabIndex={-1}>
      <Header current={article ? 'artigos' : section} />
      <main>
        {article ? <Reader article={article} /> : (
          <>
            <Hero />
            <Categories />
            <Articles />
          </>
        )}
      </main>
      <footer className="container">
        <span>© {year} {author.name}</span>
        <a href="#inicio">Voltar ao início <Icon name="arrow" /></a>
      </footer>
    </div>
  )
}
