import Navbar from './Navbar';
import Home from './Home';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Create from './Create';
import BlogDetails from './BlogDetails';
import NotFound from './NotFound';

function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-slate-50 relative">
        <Navbar />
        <div className="content max-w-4xl mx-auto p-6 md:p-10">
          <Routes>
            <Route path="/Dojo-blog/" element={<Home />} />
            <Route path="/Dojo-blog/create" element={<Create />} />
            <Route path="/Dojo-blog/blogs/:id" element={<BlogDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;