import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import SideDrawer from './SideDrawer'
import AuthModal from './AuthModal'
import ServiceGateModal from './ServiceGateModal'
import StudentChatbot from './StudentChatbot'

export default function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar onOpenHub={() => setDrawerOpen(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <ServiceGateModal />
      <AuthModal />
      <StudentChatbot />
    </div>
  )
}
