import { courses, instructors } from '../data';

function LandingPage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-xl">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Master Modern Web Development
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-8 opacity-90">
            Learn from industry experts. Build real projects. Level up your skills.
          </p>
          <a
            href="/courses"
            className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition shadow-lg"
          >
            Explore Courses →
          </a>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section>
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-secondary">Featured Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.slice(0, 3).map((course) => {
            const instructor = instructors.find((i) => i.id === course.instructorId);
            return (
              <div
                key={course.id}
                className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-32"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-secondary">{course.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-700">
                      <span className="font-semibold">Schedule:</span> {course.schedule}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-semibold">Fee:</span> {course.fee}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-semibold">Instructor:</span> {instructor?.name}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">{course.batches.length}</span> batch(es)
                      available
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <a
            href="/courses"
            className="inline-block bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition"
          >
            View All Courses
          </a>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8 sm:p-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-center text-secondary">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {courses.length}
            </div>
            <p className="text-gray-700 font-semibold">Courses Available</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {instructors.length}
            </div>
            <p className="text-gray-700 font-semibold">Expert Instructors</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {courses.reduce((sum, c) => sum + c.batches.length, 0)}
            </div>
            <p className="text-gray-700 font-semibold">Active Batches</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <p className="text-gray-700 font-semibold">Lifetime Access</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary text-white rounded-lg p-8 sm:p-12 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Start Learning?</h2>
        <p className="text-lg mb-6 opacity-90">
          Join our community of learners and take your skills to the next level.
        </p>
        <a
          href="/courses"
          className="inline-block bg-white text-secondary font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition"
        >
          Browse Courses Now
        </a>
      </section>
    </div>
  );
}

export default LandingPage;
