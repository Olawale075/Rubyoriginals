import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Store from './components/Store.jsx'

const views = { home: Home, about: About, store: Store }
const read = () => {
  const v = window.location.hash.slice(1)
  return v in views ? v : 'home'
}

export default function App() {
  const [view, setView] = useState(read)

  useEffect(() => {
    const onHash = () => { setView(read()); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => { document.title = 'Ruby Originals' }, [])

  const View = views[view]
  return (
    <>
      <Header view={view} />
      <main><View /></main>
      <Footer />
    </>
  )
}
