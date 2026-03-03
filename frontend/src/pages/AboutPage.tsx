import { organizationInfo } from '../data';

function AboutPage() {
  const { name, description, mission, instructors } = organizationInfo;

  return (
    <div className="space-y-12">
      {/* Organization Info */}
      <section className="max-w-4xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-secondary mb-6">{name}</h1>
        <p className="text-xl text-gray-700 mb-6 leading-relaxed">{description}</p>
        <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
          <h2 className="text-xl font-bold text-secondary mb-2">Our Mission</h2>
          <p className="text-gray-700 text-lg">{mission}</p>
        </div>
      </section>

      {/* Instructors Section */}
      <section>
        <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-8">
          Meet Our Instructors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor) => (
            <div
              key={instructor.id}
              className="bg-white border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
            >
              <div className="bg-gradient-to-b from-blue-400 to-blue-600 h-48 flex items-center justify-center text-white text-6xl font-bold">
                {instructor.name.charAt(0)}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-2">{instructor.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{instructor.bio}</p>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <a
                    href={`#${instructor.id}`}
                    className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition"
                  >
                    View Profile →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8 sm:p-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-secondary mb-8">
          Our Values
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="font-bold text-secondary mb-2">Excellence</h3>
            <p className="text-sm text-gray-700">
              We are committed to delivering the highest quality education.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-4xl mb-3">🤝</div>
            <h3 className="font-bold text-secondary mb-2">Community</h3>
            <p className="text-sm text-gray-700">
              Learning is better together. We foster a supportive environment.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-4xl mb-3">🚀</div>
            <h3 className="font-bold text-secondary mb-2">Innovation</h3>
            <p className="text-sm text-gray-700">
              We stay updated with the latest technologies and best practices.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="text-4xl mb-3">♿</div>
            <h3 className="font-bold text-secondary mb-2">Accessibility</h3>
            <p className="text-sm text-gray-700">
              Education should be available to everyone, everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-secondary text-white rounded-lg p-8 sm:p-12 max-w-4xl">
        <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <a
              href="mailto:hello@learninghub.com"
              className="text-blue-300 hover:text-white transition"
            >
              hello@learninghub.com
            </a>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Phone</h3>
            <a
              href="tel:+15551234567"
              className="text-blue-300 hover:text-white transition"
            >
              (555) 123-4567
            </a>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Hours</h3>
            <p className="text-gray-300">Mon - Fri: 9am - 6pm EST</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Response Time</h3>
            <p className="text-gray-300">Usually within 24 hours</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
