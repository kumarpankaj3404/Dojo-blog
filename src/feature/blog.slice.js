import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  blogs: [
    { title: 'My First Blog', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', author: 'mario', id: 1 },
    { title: 'Opening Party!', body: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', author: 'yoshi', id: 2 },
    { title: 'Dragon Ball Z', body: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.', author: 'mario', id: 3 }
  ]
};

export const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    addBlog: (state, action) => {
      state.blogs.push(action.payload);
    },
    deleteBlog: (state, action) => {
      state.blogs = state.blogs.filter(blog => String(blog.id) !== String(action.payload));
    }
  }
});

export const { addBlog, deleteBlog } = blogSlice.actions;
export default blogSlice.reducer;
