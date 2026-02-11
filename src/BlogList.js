import React from "react";
import { Link } from "react-router-dom";

const BlogList = (props) => {
  const blogs = props.blogs;
  return (
    <div className="blog-list space-y-6">
      <h1 className="text-3xl font-bold text-slate-800 mb-8 border-l-4 border-primary pl-4">{props.title}</h1>
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1"> 
        {blogs.map((blog) => (
          <div className="blog-preview group" key={blog.id}>
            <Link to={`/Dojo-blog/blogs/${blog.id}`} className="block bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-primary/20 transform hover:-translate-y-1">
              <h2 className="text-2xl font-bold text-slate-800 group-hover:text-primary transition-colors mb-2">{blog.title}</h2>
              <p className="text-sm text-slate-500 font-medium">Written by <span className="text-primary">{blog.author}</span></p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BlogList