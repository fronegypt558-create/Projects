import React, { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createComment } from '../API/Posts/Comments/addComment.api'
import toast from 'react-hot-toast'

export default function AddComment({ postId }) {
  const [content, setContent] = useState('')
  const queryClient = useQueryClient()

  const { mutate } = useMutation({
    mutationFn: (data)=>createComment(data),
    onSuccess: () => {
      toast.success('Comment added successfully')
      queryClient.invalidateQueries({ queryKey: ['comments'] })
      setContent('')
    },
    onError: (err) => {
      toast.error(`Error: ${err.message}`)
    },
  })

  function addComment() {
    const obj = {
        content:content,
        post:postId
    }
    if (content){
        mutate(obj)
    }
  }

  return (
    <div className="mt-2 flex gap-2">
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1 input input-bordered input-md"
        placeholder="Write your comment..."
        autoComplete="off"
      />
      <button
        type="button"
        onClick={addComment}
        className="btn btn-md btn-info text-white"
      >
        Add
      </button>
    </div>
  )
}
