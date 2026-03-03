import { Link, Routes, Route } from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import CoursesPage from '../pages/CoursesPage'
import FAQPage from '../pages/FAQPage'
import AboutPage from '../pages/AboutPage'
import ErrorPage from '../pages/ErrorPage'

function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="bg-secondary text-white shadow-lg sticky top-0 z-50">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold hover:text-blue-300 transition">
              Learning Hub
            </Link>
            <ul className="flex gap-4 sm:gap-6 items-center">
              <li>
                <Link
                  to="/"
                  className="hover:text-blue-300 transition text-sm sm:text-base"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/courses"
                  className="hover:text-blue-300 transition text-sm sm:text-base"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="hover:text-blue-300 transition text-sm sm:text-base"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-blue-300 transition text-sm sm:text-base"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-white mt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <h3 className="text-lg font-bold mb-2">Learning Hub</h3>
              <p className="text-sm text-gray-300">
                Making quality education accessible to everyone.
              </p>
            </div>
            <div>
              <h4 className="text-base font-semibold mb-2">Quick Links</h4>
              <ul className="space-y-1 text-sm">
                <li>
                  <Link to="/" className="text-gray-300 hover:text-white transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="text-gray-300 hover:text-white transition">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-gray-300 hover:text-white transition">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-base font-semibold mb-2">Contact</h4>
              <p className="text-sm text-gray-300">Email: hello@learninghub.com</p>
              <p className="text-sm text-gray-300">Phone: (555) 123-4567</p>
            </div>
          </div>
          <hr className="my-6 border-gray-700" />
          <p className="text-center text-sm text-gray-400">
            &copy; 2026 Learning Hub Academy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Layout
