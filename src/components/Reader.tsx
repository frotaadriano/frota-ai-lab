import Markdown from 'react-markdown'
import { author, type Article } from '../content/blog'
import { ArticleMeta } from './Articles'
import { Icon } from './Icon'

export function Reader({ article }: { article: Article }) {
  return (
    <article className="container reader" id="leitura" tabIndex={-1}>
      <a className="back" href="#artigos"><Icon name="arrow" /> Voltar aos artigos</a>
      <ArticleMeta article={article} />
      <h1>{article.title}</h1>
      <p className="byline">Por {author.name}</p>
      <img src={article.cover} alt="" width="480" height="214" />
      <div className="prose">
        <Markdown skipHtml>{article.body}</Markdown>
      </div>
      <a className="back" href="#artigos"><Icon name="arrow" /> Ver artigos recentes</a>
    </article>
  )
}
