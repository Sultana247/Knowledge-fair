import { useEffect, useState } from "react";
import Blog from "./Blog";
import Bookmarks from "./Bookmarks";


const Blogs = () => {
    const [blogs, setBlogs]=useState([]);
    const [bookmarks, setBookmarks]=useState([]);
    const [readtime, setReadtime]=useState(0);

    useEffect(()=>{
        fetch('blogs.json')
        .then(res=>res.json())
        .then(data=>setBlogs(data))
    },[])

    const handleBookmark=blog=>{
        console.log('bookmark added');
        const newBookmark = [...bookmarks, blog];
        setBookmarks(newBookmark);
    }

    const handleReadTimeSpent=(spenttime, id)=>{
        
        const totaltimeSpent = spenttime + readtime;

        setReadtime(totaltimeSpent);
        //remove books after reading
        const remainingBooks = bookmarks.filter(books=>books.id !== id);
        setBookmarks(remainingBooks);


        
    }

    return (
        <div className="flex gap-20">
            <div className="w-2/3 p-4">
                {
                blogs.map(blog=>
                <Blog key={blog.id} blog={blog} handleReadTimeSpent={handleReadTimeSpent} handleBookmark={handleBookmark}></Blog>)
            }
            </div>
            <div className="w-[410px]">
                <Bookmarks key={bookmarks.id} readtime={readtime}  blogs={blogs} bookmarks={bookmarks}></Bookmarks>
            </div>
        </div>
    );
};

export default Blogs;