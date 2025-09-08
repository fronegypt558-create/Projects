import React, { useState, useCallback } from "react";
import Styles from "./Profile.module.css";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Loader from "../Loader/Loader";
import PostItem from "../PostItem/PostItem";
import { getUserPosts } from "../API/Posts/getUserPosts.api";
import AddPost from "../AddPost/AddPost";
import Delet from "../Delet/Delet";
import { Helmet } from "react-helmet";
import PostComments from "../PostComment/PostComment";
import AddComment from "../AddComment/AddComment";

export default function Profile() {
  // State to toggle comments for each post individually
  const [openComments, setOpenComments] = useState({}); // Record<string, boolean>

  const toggleComments = useCallback((postId) => {
    setOpenComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  }, []);

  const { id } = useParams();
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["profile", id],
    queryFn: () => getUserPosts(id),
  });

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="mt-32 mx-auto w-fit text-6xl text-red-600">
        {error?.message ?? "An error occurred while fetching user posts."}
      </div>
    );

  const posts = data?.posts ?? [];

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Profile</title>
      </Helmet>

      <section className="flex flex-col items-center justify-center mt-16 gap-7 py-10">
        <AddPost />

        {posts.length === 0 && (
          <p className="text-gray-500 mt-10">This user has no posts yet.</p>
        )}

        {posts.map((post) => (
          <div
            key={post?._id}
            className="container gap-5 flex flex-col max-w-[60%] max-sm:max-w-[90%] relative p-5 rounded-xl shadow-lg dark:shadow-[rgba(0,167,244,0.08)] dark:shadow-l bg-white dark:bg-base-200"
          >
            <Link to={`/posts-details/${post._id}`}>
              <PostItem post={post} />
            </Link>

            <div className="flex gap-3 text-sm text-gray-500">
              <button type="button" className="btn btn-ghost btn-sm">
                👍 Like
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => toggleComments(post._id)}
              >
                {openComments[post._id] ? "🙈 Hide" : "💬 Comment"}
              </button>
              <button type="button" className="btn btn-ghost btn-sm">
                ↪️ Share
              </button>
            </div>

            {/* Comments Section */}
            {openComments[post._id] && (
              <div className="shadow-inner rounded-lg p-3 max-h-72 overflow-y-auto">
                <ul className="space-y-4">
                  <PostComments postId={post._id} />
                </ul>
              </div>
            )}

            <AddComment postId={post?._id} />
            <Delet postId={post?._id} />
          </div>
        ))}
      </section>
    </>
  );
}
