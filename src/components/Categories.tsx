import { articles, categories } from '../content/blog'
import { Icon } from './Icon'

export function Categories() {
  return (
    <section id="categorias" className="container grid" aria-label="Categorias" tabIndex={-1}>
      {categories.map(({ name, description, icon }) => {
        const latest = articles.find(article => article.category === name)
        return (
          <a key={name} className={`category ${icon}`} href={latest ? `#artigo/${latest.slug}` : '#artigos'}
            aria-label={latest ? `${name} — Ler ${latest.title}` : name}>
            <span className="symbol"><Icon name={icon} /></span>
            <div>
              <h2>{name}</h2>
              <p>{description}</p>
            </div>
            <Icon name="diagonal" />
          </a>
        )
      })}
    </section>
  )
}
