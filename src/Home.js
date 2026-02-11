import React from 'react'
import BlogList from './BlogList';
import { useSelector } from 'react-redux';

const Home = () => {
  const blogs = useSelector((state) => state.blog.blogs);

  return (
    <div className='Home'>
      {blogs && <BlogList blogs={blogs} title="All Blogs" />}
    </div>
  );
}

export default Home