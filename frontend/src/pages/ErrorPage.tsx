import { Link } from 'react-router-dom';

function ErrorPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-6xl sm:text-8xl font-bold text-blue-600 mb-4">404</h1>
        <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">Page Not Found</h2>
        <p className="text-lg text-gray-600 mb-8">
          Sorry, the page you are looking for doesn't exist. It might have been moved or deleted.
        </p>

        <div className="space-y-4 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row justify-center">
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition"
          >
            Go Home
          </Link>
          <Link
            to="/courses"
            className="inline-block bg-secondary text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-800 transition"
          >
            Browse Courses
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-300">
          <p className="text-gray-600 mb-4">
            Need help? Check out these popular pages:
          </p>
          <ul className="space-y-2">
            <li>
              <Link to="/courses" className="text-blue-600 hover:text-blue-700 transition">
                All Courses
              </Link>
            </li>
            <li>
              <Link to="/faq" className="text-blue-600 hover:text-blue-700 transition">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-blue-600 hover:text-blue-700 transition">
                About Us
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ErrorPage;
