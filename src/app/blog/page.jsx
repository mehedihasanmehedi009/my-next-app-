 import Link from "next/link";

const AboutBlog = () => {
  const blogs = [
    {
      id: 1,
      title: "Introduction to Next.js",
      author: "Mehedi Hasan",
      category: "Web Development",
      description: "Next.js is a React framework for building fast and modern web applications.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      date: "2026-12-01",
      readTime: "5 min",
    },
    {
      id: 2,
      title: "Learning JavaScript ES6",
      author: "Rahim Ahmed",
      category: "JavaScript",
      description: "Learn modern JavaScript features including arrow functions, destructuring, map, filter, and promises.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      date: "2026-12-02",
      readTime: "7 min",
    },
    {
      id: 3,
      title: "Getting Started with MongoDB",
      author: "Karim Hasan",
      category: "Database",
      description: "MongoDB is a NoSQL database that helps developers store and manage application data.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
      date: "2026-12-03",
      readTime: "6 min",
    },
    {
      id: 4,
      title: "Building UI with Tailwind CSS",
      author: "Sakib Khan",
      category: "Frontend",
      description: "Tailwind CSS makes it easy to build responsive and beautiful user interfaces.",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8",
      date: "2026-12-04",
      readTime: "4 min",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 py-10">

      <h1 className="text-3xl font-bold mb-8">
        About Blog
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="border rounded-xl overflow-hidden shadow-md"
          >

            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-5">

              <span className="text-sm text-blue-600 font-semibold">
                {blog.category}
              </span>

              <h2 className="text-xl font-bold mt-2">
                {blog.title}
              </h2>

              <p className="text-gray-600 mt-3">
                {blog.description}
              </p>

              <div className="flex justify-between mt-5 text-sm text-gray-500">
                <span>{blog.author}</span>
                <span>{blog.readTime}</span>
              </div>

              <p className="text-sm text-gray-400 mt-3">
                {blog.date}
              </p>

              <Link
                href={`/blog/${blog.id}`}
                className="block text-center mt-5 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
              >
                View Details
              </Link>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default AboutBlog;