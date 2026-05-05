import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Splash from './pages/Splash'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import RouteDetail from './pages/RouteDetail'
import CharacterSelect from './pages/CharacterSelect'
import TaskCenter from './pages/TaskCenter'
import Profile from './pages/Profile'
import Completion from './pages/Completion'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setIsAuthenticated(true)
    }
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Splash />
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={isAuthenticated ? <Home /> : <Navigate to="/login" />}>
          <Route path="route/:routeId" element={<RouteDetail />} />
          <Route path="route/:routeId/character" element={<CharacterSelect />} />
          <Route path="task" element={<TaskCenter />} />
          <Route path="profile" element={<Profile setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="completion" element={<Completion />} />
        </Route>
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
      </Routes>
    </Router>
  )
}

export default App
