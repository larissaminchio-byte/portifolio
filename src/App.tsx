import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import CasePage from './CasePage'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/case/:slug" element={<CasePage />} />
      </Routes>
    </HashRouter>
  )
}
