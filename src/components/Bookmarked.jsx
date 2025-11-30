import React from 'react';

const Bookmarked = ({bookmark}) => {
    
    return (
        <div className='text-left p-5 rounded-lg mt-4 bg-white'>
            <h3 className='text-lg font-semibold'>{bookmark.title}</h3>
        </div>
    );
};

export default Bookmarked;