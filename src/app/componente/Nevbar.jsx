 import Link from 'next/link'
import React from 'react'

const Nevbar = () => {
  const Links = (
    <>
      <li><Link className="text-gray-800 hover:text-blue-600" href="/">Home</Link></li>
      <li><Link className="text-gray-800 hover:text-blue-600" href="/contact">Contact</Link></li>
      <li><Link className="text-gray-800 hover:text-blue-600" href="/blog">Blog</Link></li>
      <li><Link className="text-gray-800 hover:text-blue-600" href="/dashborad">Dashboard</Link></li>
    </>
  )

  return (
    <div className="navbar bg-white text-gray-900 shadow-sm px-4">

      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-gray-900">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>

          <ul className="menu menu-sm dropdown-content bg-white rounded-box z-10 mt-3 w-52 p-2 shadow">
            {Links}
          </ul>
        </div>

        <Link href="/" className="btn btn-ghost text-xl font-bold text-blue-600">
          MyBlog
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {Links}
        </ul>
      </div>

      <div className="navbar-end">
        <Link href="/blog" className="btn bg-blue-600 text-white hover:bg-blue-700 border-none">
          Explore
        </Link>
      </div>

    </div>
  )
}

export default Nevbar