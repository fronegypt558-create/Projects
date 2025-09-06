import Styles from './Home.module.css'
import { useQuery } from '@tanstack/react-query'
import Loader from '../Loader/Loader';
import PostItem from '../PostItem/PostItem';
import { Link } from 'react-router-dom';
import { getAllPosts } from '../API/Posts/GetAllPosts.api';
import AddPost from '../AddPost/AddPost';
import { Helmet } from 'react-helmet';
import { useState } from 'react';
import PostComments from '../PostComment/PostComment';
import AddComment from '../AddComment/AddComment';


export default function Home() {
    
    const [showComments, setShowComments] = useState(false);

    
    let {data, isLoading, isError, error} = useQuery({
        queryKey: ['posts'],
        queryFn: getAllPosts
    });
    console.log(data)

    if (isLoading) return <Loader/>;
    if (isError) return <div className='mt-32 mx-auto w-fit text-6xl text-red-600'>{error.message}</div>;

    return (
        <>
        <Helmet>
            <meta charSet="utf-8" />
            <title>Home</title>
        </Helmet>
        <section className='flex flex-col items-center justify-center mt-16 gap-7 py-10'>
            <AddPost/>
            {data?.posts.map((post) => {
                return (
                    <div key={post?._id} className="container gap-5 flex flex-col max-w-[60%] max-sm:max-w-[90%]  p-5 rounded-xl shadow-lg dark:shadow-[rgba(0,167,244,0.08)] dark:shadow-l bg-white dark:bg-base-200">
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
                    </div>
                )})}
        </section>
        </>
    )
}