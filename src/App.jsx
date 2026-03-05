import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Anthro from './pages/AnthropologicalTheories'
import KeywordBlitzGame from './pages/KeywordBlitzGame'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Anthro />} />
        <Route path="/avengers" element={<KeywordBlitzGame />} />
      </Routes>
    </>
  )
}

export default App
