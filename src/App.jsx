import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Home from './pages/Home.jsx'
import Course from './pages/Course.jsx'
import ModuleView from './pages/ModuleView.jsx'
import Tool from './pages/Tool.jsx'
import Glossary from './pages/Glossary.jsx'
import Progress from './pages/Progress.jsx'

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/curso" element={<Course />} />
              <Route path="/curso/:moduleId" element={<ModuleView />} />
              <Route path="/herramienta" element={<Tool />} />
              <Route path="/glosario" element={<Glossary />} />
              <Route path="/progreso" element={<Progress />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  )
}
