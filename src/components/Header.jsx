const links = [['home', 'Home'], ['about', 'About'], ['store', 'Store']]

export default function Header({ view }) {
  return (
    <header>
      <div className="wrap">
        <a className="mark" href="#home">RUBY ORIGINALS</a>
        <nav>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={view === id ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
