import React from 'react';

const Header = () => {
    return (
        <div>
            
            <div className='container mx-auto flex justify-between mb-8'>
            <h2 className='font-bold text-4xl'>Knowledge Fair</h2>
            <img src="../../images/profile.png" alt="" />
            </div>
            {/* underline */}
            <div className='border border-solid text-[#11111126] mb-8'></div>
        </div>
        
    );
};

export default Header;