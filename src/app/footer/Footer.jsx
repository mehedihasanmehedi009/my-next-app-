 import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white border-t border-blue-700 mt-16">

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* About */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            MyBlog
          </h2>

          <p className="mt-4 text-blue-100 leading-7">
            Welcome to MyBlog. Explore web development,
            JavaScript, Next.js, MongoDB and modern technology.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li><Link href="/" className="text-blue-100 hover:text-white">Home</Link></li>
            <li><Link href="/about" className="text-blue-100 hover:text-white">About</Link></li>
            <li><Link href="/blog" className="text-blue-100 hover:text-white">Blog</Link></li>
            <li><Link href="/contact" className="text-blue-100 hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">
            Contact Us
          </h3>

          <p className="text-blue-100">Email: mehedihasan@example.com</p>
          <p className="mt-3 text-blue-100">Location: Bangladesh</p>

          <div className="flex gap-4 mt-5">
            <a href="https://facebook.com" className="hover:text-white text-blue-100">Facebook</a>
            <a href="https://github.com" className="hover:text-white text-blue-100">GitHub</a>
          </div>
        </div>

      </div>

      <div className="border-t border-blue-500 py-5 text-center text-sm text-blue-100">
        © {new Date().getFullYear()} MyBlog. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;