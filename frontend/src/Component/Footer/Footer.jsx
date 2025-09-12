export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* About Section */}
        <div>
          <h2 className="text-lg font-semibold text-white">Innovation Lab</h2>
          <p className="mt-2 text-sm">
            Fostering creativity and innovation through technology, research, and collaboration.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white">Quick Links</h2>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a href="#about" className="hover:text-blue-400">About Us</a></li>
            <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
            <li><a href="#team" className="hover:text-blue-400">Our Team</a></li>
            <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-lg font-semibold text-white">Contact</h2>
          <p className="mt-2 text-sm">123 College Road, Campus City</p>
          <p className="text-sm">Email: innovationlab@college.edu</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 text-sm mt-6 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Innovation Lab. All rights reserved.
      </div>
    </footer>
  );
}
