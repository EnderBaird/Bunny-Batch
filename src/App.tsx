import Home from './pages/Home'
import './App.css'
import Nav from './components/Nav'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div className="flex flex-col h-dvh bg-[var(--bg)] text-[var(--text)] ovetrflow-hidden">
      <main className="min-h-0 flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main >

      <Nav />
    </div >
  )
}

export default App
