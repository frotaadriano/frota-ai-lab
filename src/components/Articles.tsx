import { articles, categories, type Article } from '../content/blog'
import { Icon } from './Icon'

export function ArticleMeta({ article }: { article: Article }) {
  const category = categories.find(item => item.name === article.category)
  const minutes = Math.ceil(article.body.trim().split(/\s+/).length / 200)
  const date = new Date(article.date).toLocaleDateString('pt-BR', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })

  return (
    <div className="meta">
      <span className={category?.icon}>{article.category}</span>
      <time dateTime={article.date}>{date}</time>
      <span><Icon name="clock" /> {minutes} min</span>
    </div>
  )
}

export function Articles() {
  return (
    <section className="container articles" id="artigos" tabIndex={-1} aria-labelledby="recent">
      <h2 id="recent">Artigos recentes</h2>
      <div className="grid">
        {articles.map(article => (
          <article key={article.slug} className="card">
            <img src={article.cover} alt="" width="480" height="214" />
            <div className="card-text">
              <ArticleMeta article={article} />
              <h3><a href={`#artigo/${article.slug}`}>{article.title}</a></h3>
              <p>{article.summary}</p>
              <span className="read">Ler artigo <Icon name="arrow" /></span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
