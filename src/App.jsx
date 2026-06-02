import { Routes, Route, Link } from 'react-router-dom';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import './App.css'

function App() {

  return (
     <div className="min-h-screen bg-sky-50">
      <nav className="bg-white border-b border-sky-200 px-4 py-3 flex gap-4 text-sm">
        <Link to="/" className="text-sky-600 font-bold">Contact</Link>
        <Link to="/admin" className="text-sky-600">Admin</Link>
      </nav>
      <div className="px-4 py-8">
        <Routes>
          <Route path="/" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
