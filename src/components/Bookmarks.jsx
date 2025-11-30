import React from 'react';
import Bookmarked from './bookmarked';

const Bookmarks = ({bookmarks, readtime}) => {
    
    return (
        <div>
            <div className='p-4 border text-[#6047EC] bg-[#6047EC1A] mb-6 rounded-lg'>
                <h3 className='font-bold text-2xl text-[#6047EC] underline'>Spent time on read : {readtime} min</h3>
            </div>

            <div className='bg-[#1111110D] rounded-lg p-8'>
            
                <h3 className='font-bold text-2xl'>Bookmarked Blogs: {bookmarks.length}</h3>
                {
                    bookmarks.map((bookmark, idx)=>
                    <Bookmarked key={idx} bookmark={bookmark}></Bookmarked>)
                }
            </div>
        </div>
    );
};

export default Bookmarks;