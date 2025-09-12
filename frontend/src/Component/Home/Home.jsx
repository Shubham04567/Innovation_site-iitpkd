export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section
        id="home"
        className="flex-1 flex items-center justify-center bg-gradient-to-r from-blue-50 to-white pt-24 pb-16"
      >
        <div className="text-center max-w-3xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Welcome to the <span className="text-blue-600">Innovation Lab</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            A hub of creativity and technology where students explore, build,
            and innovate for a better tomorrow.
          </p>
          <div className="mt-6 space-x-4">
            <a
              href="#about"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
            >
              Learn More
            </a>
            <a
              href="#projects"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
            >
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900">About Us</h2>
          <p className="mt-4 text-gray-600 text-lg">
            Our Innovation Lab is a space dedicated to encouraging new ideas,
            research, and hands-on experimentation. We provide mentorship,
            tools, and resources to help students turn their concepts into real
            solutions.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Featured Projects
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600">
                Smart Campus System
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                IoT-based solution for managing campus facilities efficiently.
              </p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600">
                AI Health Assistant
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                AI-powered chatbot for providing basic health guidance.
              </p>
            </div>
            <div className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600">
                Green Energy Tracker
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                A platform to monitor renewable energy usage across campus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Meet Our Team
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg">
              <h3 className="text-xl font-semibold">Dr. A. Kumar</h3>
              <p className="text-gray-600">Faculty Mentor</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg">
              <h3 className="text-xl font-semibold">Priya Sharma</h3>
              <p className="text-gray-600">Student Lead</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg">
              <h3 className="text-xl font-semibold">Rahul Verma</h3>
              <p className="text-gray-600">Research Coordinator</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h2 className="text-3xl font-bold text-gray-900">Get in Touch</h2>
          <p className="mt-4 text-gray-600">
            Have an idea or project in mind? Reach out to us.
          </p>
          <form className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
