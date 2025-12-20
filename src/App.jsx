import Navbar from "./components/navigation"
import { useEffect, useState } from "react"
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import AboutPage from "./pages/About"
import ServicesPage from "./pages/Services"
import GalleryPage from "./pages/Gallery"
import AdminLogin from "./pages/AdminLogin"
import AdminDashboard from "./pages/AdminDashboard"

function App() {
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash || "#/"
    return hash.startsWith("#") ? hash.slice(1) : hash
  })

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash || "#/"
      setRoute(hash.startsWith("#") ? hash.slice(1) : hash)
    }

    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  const page =
    route === "/projects" ? (
      <Projects />
    ) : route === "/gallery" ? (
      <GalleryPage />
    ) : route === "/about" ? (
      <AboutPage />
    ) : route === "/services" ? (
      <ServicesPage />
    ) : route === "/admin/login" ? (
      <AdminLogin />
    ) : route === "/admin/dashboard" ? (
      <AdminDashboard />
    ) : (
      <Home />
    )

  const showNavbar = !route.startsWith("/admin/")

  return (
    <div className="min-h-screen bg-background text-foreground">
      {showNavbar && <Navbar />}
      {page}
    </div>
  )
}

export default App
