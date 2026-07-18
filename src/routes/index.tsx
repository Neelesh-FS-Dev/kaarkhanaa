import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { RootLayout } from '../layouts/RootLayout'

// Route-based code splitting — each page ships in its own chunk.
const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const Projects = lazy(() => import('../pages/Projects'))
const ProjectDetail = lazy(() => import('../pages/ProjectDetail'))
const Services = lazy(() => import('../pages/Services'))
const Contact = lazy(() => import('../pages/Contact'))
const Admin = lazy(() => import('../pages/Admin'))
const NotFound = lazy(() => import('../pages/NotFound'))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="services" element={<Services />} />
        <Route path="contact" element={<Contact />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
