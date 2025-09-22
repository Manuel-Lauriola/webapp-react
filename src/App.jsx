import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import DettaglioFilm from './components/DettaglioFilm'
import Header from './components/Header'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/films/:id" element={<DettaglioFilm />} />
      </Routes>
    </>
  )
}

export default App
