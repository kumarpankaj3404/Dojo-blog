import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteBlog } from "./feature/blog.slice";

const BlogDetails = () => {
    const { id } = useParams();
    const blogs = useSelector((state) => state.blog.blogs);
    const blog = blogs.find(blog => String(blog.id) === id);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleDelete = () => {
        dispatch(deleteBlog(id));
        navigate('/Dojo-blog/');
    }

    return (
        <div className="blog-details max-w-3xl mx-auto">
            {blog && (
                <article className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{blog.title}</h2>
                    <p className="text-sm text-slate-500 mb-8 border-b border-slate-100 pb-4">
                        Written by <span className="text-primary font-semibold">{blog.author}</span>
                    </p>
                    <div className="text-lg text-slate-600 leading-relaxed mb-10 whitespace-pre-wrap font-serif">
                        {blog.body}
                    </div>
                    <button 
                        onClick={handleDelete} 
                        className="bg-rose-500 text-white px-6 py-2 rounded-lg hover:bg-rose-600 transition-colors shadow-md hover:shadow-lg flex items-center gap-2 font-medium"
                    >
                        Delete Blog
                    </button>
                </article>
            )}
        </div>
    );
}

export default BlogDetails;