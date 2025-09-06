import React from 'react'
import Styles from './PostComment.module.css'
import { useQuery } from '@tanstack/react-query'
import { getComments } from '../API/Posts/Comments/getComments.api'
import Comments from '../Comments/Comments'

export default function PostComments({ postId }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['comments', postId],
    queryFn: () => getComments(postId),
  })

  if (isLoading) return <div>Loading comments...</div>
  if (isError) return <div>Failed to load comments</div>

  return (
    <>
      {data?.comments?.slice(0, 10).map((comment) => (
        <Comments key={comment._id} comment={comment} />
      ))}
    </>
  )
}
