import { useEffect, useState } from "react";
import Blog from "./Blog";


const Blogs = () => {
    const [blogs, setBlogs]=useState([]);

    useEffect(()=>{
        fetch('blogs.json')
        .then(res=>res.json())
        .then(data=>setBlogs(data))
    },[])

    return (
        <div className="flex ">
            <div className="w-2/3 p-4">
                {
                blogs.map(blog=>
                <Blog key={blog.id} blog={blog}></Blog>)
            }
            </div>
            <div className="w-1/3">
                <h3>Bookmarked:</h3>
            </div>
        </div>
    );
};

export default Blogs;