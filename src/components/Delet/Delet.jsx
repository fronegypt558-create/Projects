import React from 'react'
import Styles from './Delet.module.css'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deletePost } from '../API/Posts/deletePost.api';
import toast from 'react-hot-toast';

export default function Delet( {postId} ) {
    console.log(postId)
    const queryClient = useQueryClient();
    const { mutate, isPending} = useMutation({
        mutationFn: (id) => deletePost(id),
        onSuccess: () => {
            toast.success('Post deleted successfully!');
            queryClient.invalidateQueries({ queryKey: ['profile'] });
            queryClient.invalidateQueries({ queryKey: ['posts'] });
        },
        onError: (err) => {
            toast.error(`Error: ${err.message}`);
        }
    });

    return (
        <button
            className="btn btn-error absolute top-4 right-4"
            disabled={isPending}
            onClick={() => mutate(postId)}
        >
            {isPending ? 'Deleting...' : 'Delete'}
        </button>
    )
}

