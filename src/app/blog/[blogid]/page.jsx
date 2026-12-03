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
  // Get Dynamic ID
  const { blogid } = await params;

  // Find Blog
  const blog = blogs.find((item) => item.id === parseInt(blogid));
  // Not Found
  if (!blog) {
    return (
      <h1 className="text-center text-3xl mt-10">
        Blog Not Found!
      </h1>
    );
  }

  // Blog Details
  return (
    <div className="max-w-4xl mx-auto px-5 py-10">

      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-80 object-cover rounded-xl"
      />

      <h1 className="text-3xl font-bold mt-6">
        {blog.title}
      </h1>

      <p className="text-blue-600 mt-3">
        {blog.category}
      </p>

      <p className="text-gray-600 mt-5">
        {blog.description}
      </p>

      <div className="flex gap-5 mt-6 text-gray-500">
        <p>Author: {blog.author}</p>
        <p>Date: {blog.date}</p>
        <p>{blog.readTime}</p>
      </div>

    </div>
  );
};

export default BlogDetail;