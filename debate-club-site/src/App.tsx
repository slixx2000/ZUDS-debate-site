import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhatWeDo from './components/WhatWeDo'
import WhyJoin from './components/WhyJoin'
import GetInvolved from './components/GetInvolved'
import Footer from './components/Footer'
import AdminLayout from './admin/AdminLayout'

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-debate-darker">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhatWeDo />
        <WhyJoin />
        <GetInvolved />
      </main>
      <Footer />
    </div>
  )
}

import OverviewDashboard from './admin/OverviewDashboard'
import MembershipView from './admin/MembershipView'
import CMSView from './admin/CMSView'
import FinanceView from './admin/FinanceView'
import ArchiveView from './admin/ArchiveView'
import TasksView from './admin/TasksView'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<OverviewDashboard />} />
        <Route path="membership" element={<MembershipView />} />
        <Route path="cms" element={<CMSView />} />
        <Route path="finances" element={<FinanceView />} />
        <Route path="archive" element={<ArchiveView />} />
        <Route path="tasks" element={<TasksView />} />
      </Route>
    </Routes>
  )
}

export default App
