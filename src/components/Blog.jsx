

const Blog = ({blog, handleBookmark, handleReadTimeSpent}) => {
    
    const {id, title, cover, author_img, author, posted_date, reading_time, hashtags}=blog;
   
    return (
        <div>
            <div className="w-[845px] text-left">
                <img className="w-full rounded-l-lg mb-8" src={cover} alt="" />
                <div className="mb-4 flex justify-between">
                    <div className="flex gap-6">
                        <img className="w-[60px] h-[60px]" src={author_img} alt="" />
                        <div className="text-left">
                            <h4 className="font-bold text-2xl">{author}</h4>
                            <p className="font-semibold text-[#11111199]">{posted_date}</p>
                        </div>
                    </div>
                    <div className="flex gap-2 text-[#11111199] font-medium text-[20px] items-center justify-center">
                        <p><span>{reading_time}</span> min read</p>
                        <button onClick={()=>handleBookmark(blog)} ><i className="fa-regular fa-bookmark"></i></button>
                    </div>
                </div>
                <h3 className="font-bold text-4xl mb-2">{title}</h3>
                <p className="font-medium text-[20px] text-[#11111199] flex gap-4 mb-5">
                    {hashtags.map(hashtag => <span>#{hashtag}</span>)}
                </p>
                <button onClick={()=>handleReadTimeSpent(reading_time, id)} className="font-semibold text-[20px] text-[#6047EC] underline mb-10">Mark as read</button>
                <div className="border-1 solid text-[#1111111A] mb-10"></div>
            </div>
        </div>
    );
};

export default Blog;