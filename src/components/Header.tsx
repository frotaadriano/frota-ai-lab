import { ThemeSwitcher } from './ThemeSwitcher'
import { useRef, useState } from 'react'
import { author } from '../content/blog'
import { Icon } from './Icon'

const links = [
  { id: 'inicio', text: 'Início' },
  { id: 'categorias', text: 'Categorias' },
  { id: 'artigos', text: 'Artigos' },
]

export function Header({ current }: { current: string }) {
  const [expanded, setExpanded] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const about = useRef<HTMLDialogElement>(null)

  function closeMenu() {
    setExpanded(false)
    menu.current?.focus()
  }

  return (
    <header
      className="site-header"
      onKeyDown={event => {
        if (event.key === 'Escape' && expanded) closeMenu()
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
      }}
    >
      <div className="container header-inner">
        <a className="brand" href="#inicio" onClick={() => setExpanded(false)}>
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} width="36" height="36" alt="" />
          <span>Frota <b>AI</b> Lab</span>
        </a>
        <ThemeSwitcher />
        <button className="menu" ref={menu} aria-label="Menu principal"
          aria-expanded={expanded} aria-controls="navigation" onClick={() => setExpanded(!expanded)}>
          <Icon name={expanded ? 'close' : 'menu'} />
        </button>
        <nav id="navigation" aria-label="Principal" className={expanded ? 'expanded' : ''}>
          {links.map(link => (
            <a key={link.id} href={`#${link.id}`} onClick={() => setExpanded(false)}
              aria-current={link.id === current ? 'location' : undefined}>
              {link.text}
            </a>
          ))}
          <button className="about-button" aria-haspopup="dialog" onClick={() => {
            if (expanded) closeMenu()
            about.current?.showModal()
          }}>
            <Icon name="user" /> Sobre mim
          </button>
        </nav>
      </div>
      <dialog ref={about} aria-labelledby="about-title">
        <button className="close" aria-label="Fechar" onClick={() => about.current?.close()}>
          <Icon name="close" />
        </button>
        <h2 id="about-title">{author.name}</h2>
        <p>{author.bio}</p>
        <p>{author.lab}</p>
      </dialog>
    </header>
  )
}
