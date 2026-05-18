import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import { UserActivityProvider } from './context/UserActivityContext'
import { ServiceAccessProvider } from './context/ServiceAccessContext'
import { SearchProvider } from './context/SearchContext'
import Layout from './components/Layout'
import SplashScreen from './components/SplashScreen'
import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import CategoryPage from './pages/CategoryPage'
import StudentHubPage from './pages/StudentHubPage'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route path="/students" element={<StudentHubPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  const [showSplash, setShowSplash] = useState(
    () => !sessionStorage.getItem('bharat-seva-intro')
  )

  const handleSplashComplete = () => {
    sessionStorage.setItem('bharat-seva-intro', '1')
    setShowSplash(false)
  }

  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <UserActivityProvider>
            <ServiceAccessProvider>
              <SearchProvider>
                {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
                <AppRoutes />
              </SearchProvider>
            </ServiceAccessProvider>
          </UserActivityProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
