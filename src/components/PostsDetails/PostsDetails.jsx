import React from 'react'
import Styles from './PostsDetails.module.css'
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Loader from '../Loader/Loader';
import PostItem from '../PostItem/PostItem';
import { getSinglePost } from '../API/Posts/SinglePost.api';
import {Helmet} from "react-helmet";
import { useState } from 'react';
import PostComments from '../PostComment/PostComment';
import AddComment from '../AddComment/AddComment';

export default function PostsDetails() {
    
    const [showComments, setShowComments] = useState(false);

    let {id} = useParams();

    let {data, isLoading, isError, error} = useQuery({
        queryKey: ['post-details',id],
        queryFn: ()=>getSinglePost(id)
    });

    if (isLoading) return <Loader/>;
    if (isError) return <div className='mt-32 mx-auto w-fit text-6xl text-red-600'>{error.message}</div>;

    return (
        <>
        <Helmet>
            <meta charSet="utf-8" />
            <title>Post Details</title>
        </Helmet>
        <section className='flex flex-col items-center justify-center mt-16 gap-7 py-10 '>
            <div key={data?.post?._id} className="container gap-5 flex flex-col max-w-[60%] max-sm:max-w-[90%]  p-5 rounded-xl shadow-lg dark:shadow-[rgba(0,167,244,0.08)] dark:shadow-l bg-white dark:bg-base-200">
                <PostItem post={data?.post} key={data?.post?._id}/>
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
                            <PostComments postId={data?.post._id}/>
                        </ul>
                    </div>
                )}
                <AddComment postId={data?.post?._id}/>
            </div>
        </section>
        </>
    )
}
