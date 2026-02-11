import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addBlog } from './feature/blog.slice';

const Create = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('Mario');

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const blog = { title, body, author, id: Date.now() };
    
    dispatch(addBlog(blog));
    navigate('/Dojo-blog/');
  }


  return (
    <div className='create max-w-xl mx-auto'>
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
        <h1 className="text-2xl font-bold text-slate-800 mb-8 text-center">Add a New Blog</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Blog Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-slate-700"
              placeholder="Enter blog title..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Blog Content</label>
            <textarea
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all min-h-[150px] text-slate-700 resize-y"
              placeholder="Write your story..."
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Author</label>
            <select
              value={author}
              onChange={(e) => { setAuthor(e.target.value) }}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-slate-700 cursor-pointer"
            >
              <option value="mario">Mario</option>
              <option value="yoshi">Yoshi</option>
            </select>
          </div>

          <div className="pt-4">
            <button className="w-full bg-primary text-white font-bold py-3 px-6 rounded-xl hover:bg-rose-600 transition-all shadow-md hover:shadow-lg transform active:scale-95">
              Add Blog
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Create