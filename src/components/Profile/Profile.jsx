import React, { useState } from 'react'
import Styles from './Profile.module.css'
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query';
import Loader from '../Loader/Loader';
import PostItem from '../PostItem/PostItem';
import Comments from '../Comments/Comments';
import { getUserPosts } from '../API/Posts/getUserPosts.api';
import AddPost from '../AddPost/AddPost';
import Delet from '../Delet/Delet';
import { Helmet } from 'react-helmet';
import PostComments from '../PostComment/PostComment';
import AddComment from '../AddComment/AddComment';

export default function Profile() {

    const [showComments, setShowComments] = useState(false);
    
    let {id} = useParams();
    let {data ,isError ,error ,isLoading} = useQuery({
        queryKey: ['profile'],
        queryFn: () => getUserPosts(id)
    })
    console.log(data)
    if (isLoading) return <Loader/>;
    if (isError) return <div className='mt-32 mx-auto w-fit text-6xl text-red-600'>{error.message}</div>;

    return (
    <>
<>
        <Helmet>
            <meta charSet="utf-8" />
            <title>Profile</title>
        </Helmet>
        <section className='flex flex-col items-center justify-center mt-16 gap-7 py-10'>
            <AddPost/>
            {data?.posts.map((post) => {
                return (
                    <div key={post?._id} className="container gap-5 flex flex-col max-w-[60%] max-sm:max-w-[90%] relative p-5 rounded-xl shadow-lg dark:shadow-[rgba(0,167,244,0.08)] dark:shadow-l bg-white dark:bg-base-200">
                        <Link to={`/posts-details/${post._id}`}><PostItem post={post} key={post?._id}/></Link>
                        <div className="flex gap-3 text-sm text-gray-500">
                            <button className="btn btn-ghost btn-sm">👍 Like</button>
                            <button
                                className="btn btn-ghost btn-sm"
                                onClick={() => setShowComments(!showComments)}>
                                    💬 Comment
                            </button>
                            <button className="btn btn-ghost btn-sm">↪️ Share</button>
                        </div>
                        {/* Comments Section */}
                        {showComments && (
                            <div className='shadow-inner'>
                                <ul className="space-y-4">
                                    <PostComments postId={post._id}/>
                                </ul>                              
                            </div>
                        )}
                        <AddComment postId={post?._id}/>
                        <Delet postId={post?._id}/>
                    </div>
                )})}
        </section>
        </>
    </>
    )
}
