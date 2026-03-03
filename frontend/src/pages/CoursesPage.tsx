import { useState } from 'react';
import { courses, instructors } from '../data';

function CoursesPage() {
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const toggleCourse = (courseId: string) => {
    setExpandedCourseId(expandedCourseId === courseId ? null : courseId);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl sm:text-5xl font-bold text-secondary mb-4">Our Courses</h1>
        <p className="text-lg text-gray-600">
          Explore our comprehensive range of courses designed to help you master modern web development.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {courses.map((course) => {
          const instructor = instructors.find((i) => i.id === course.instructorId);
          const isExpanded = expandedCourseId === course.id;

          return (
            <div
              key={course.id}
              className="bg-white border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
            >
              <div
                onClick={() => toggleCourse(course.id)}
                className="p-6 cursor-pointer bg-gradient-to-r from-blue-500 to-blue-600 text-white"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold mb-2">{course.name}</h2>
                    <p className="text-blue-100">{course.description}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-3xl font-bold">{course.fee}</p>
                    <p className="text-sm text-blue-100">One-time fee</p>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="p-6 bg-gray-50 border-t border-gray-300 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-secondary mb-2">
                        Schedule
                      </h3>
                      <p className="text-gray-700">{course.schedule}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-secondary mb-2">
                        Instructor
                      </h3>
                      <p className="text-gray-700 font-semibold">{instructor?.name}</p>
                      <p className="text-sm text-gray-600">{instructor?.bio}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-secondary mb-4">
                      Available Batches
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {course.batches.map((batch) => (
                        <div
                          key={batch.id}
                          className="bg-white p-4 border border-gray-200 rounded-lg"
                        >
                          <p className="font-semibold text-secondary mb-2">{batch.name}</p>
                          <p className="text-sm text-gray-600">
                            Start: {new Date(batch.startDate).toLocaleDateString()}
                          </p>
                          <p className="text-sm text-gray-600">
                            End: {new Date(batch.endDate).toLocaleDateString()}
                          </p>
                          <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition text-sm font-semibold">
                            Enroll Now
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-secondary mb-2">
                      What You'll Learn
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      <li>Master the core concepts and best practices</li>
                      <li>Build real-world projects</li>
                      <li>Work with modern tools and frameworks</li>
                      <li>Collaborate with peers in a supportive community</li>
                      <li>Receive personalized feedback from instructors</li>
                    </ul>
                  </div>
                </div>
              )}

              {!isExpanded && (
                <div className="p-6 bg-gray-50 border-t border-gray-300 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">{course.batches.length}</span> batch(es)
                      | Instructor:{' '}
                      <span className="font-semibold">{instructor?.name}</span>
                    </p>
                  </div>
                  <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition font-semibold">
                    View Details
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {courses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">No courses available at the moment.</p>
        </div>
      )}
    </div>
  );
}

export default CoursesPage;
