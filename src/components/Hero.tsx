import { author } from '../content/blog'
import artwork from '../assets/fluxo.webp'
import { Icon } from './Icon'

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="headline">
      <div className="intro">
        <p className="eyebrow">Blog de {author.name}</p>
        <h1 id="headline">Arquitetura de<br />Soluções e <span>GenAI.</span></h1>
        <p className="description">{author.introduction}</p>
        <a className="primary" href="#artigos">Explorar artigos <Icon name="arrow" /></a>
      </div>
      <img className="artwork" src={artwork} alt="" width="840" height="560" fetchPriority="high" />
    </section>
  )
}
