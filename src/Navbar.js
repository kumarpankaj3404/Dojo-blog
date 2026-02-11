import {Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary tracking-tight translate-y-[1px]">The Dojo-Blog</h1>
        <div className="links flex items-center gap-6">
            <Link to='/Dojo-blog/' className="text-slate-600 hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link to="/Dojo-blog/create" className="bg-primary text-white px-5 py-2 rounded-full hover:bg-rose-600 transition-colors shadow-sm hover:shadow-md font-medium">
              New Blog
            </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;
