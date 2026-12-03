 import Link from "next/link";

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

const BlogDetail = async ({ params }) => {
  const { blogid } = await params;

  const blog = blogs.find(
    (item) => item.id === Number(blogid)
  );

  if (!blog) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-5">
        <h1 className="text-4xl font-bold text-red-500">
          404
        </h1>
        <p className="text-xl text-gray-600 mt-3">
          Blog Not Found!
        </p>

        <Link
          href="/blog"
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">

      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 mb-8 transition"
        >
          <span>←</span> Back to Blogs
        </Link>

        {/* Blog Card */}
        <article className="bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Image */}
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-64 md:h-[420px] object-cover"
          />

          <div className="p-6 md:p-10">

            {/* Category */}
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              {blog.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mt-6 leading-tight">
              {blog.title}
            </h1>

            {/* Author Information */}
            <div className="flex flex-wrap items-center gap-5 mt-6 pb-6 border-b border-gray-200">

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {blog.author.charAt(0)}
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Written by
                  </p>
                  <p className="font-semibold text-gray-800">
                    {blog.author}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Published
                </p>
                <p className="font-semibold text-gray-800">
                  {blog.date}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Reading Time
                </p>
                <p className="font-semibold text-gray-800">
                  {blog.readTime}
                </p>
              </div>

            </div>

            {/* Description */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                About This Article
              </h2>

              <p className="text-gray-600 text-lg leading-8">
                {blog.description}
              </p>
            </div>

            {/* Bottom Button */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <Link
                href="/blog"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold transition shadow-md"
              >
                ← Back to All Blogs
              </Link>
            </div>

          </div>
        </article>

      </div>
    </div>
  );
};

export default BlogDetail;