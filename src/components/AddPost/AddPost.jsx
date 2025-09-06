import React, { useState } from 'react'
import Styles from './AddPost.module.css'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addPost } from '../API/Posts/addPosts.api';
import toast from 'react-hot-toast';

export default function AddPost() {
    const queryClient = useQueryClient();
    const [body, setBody] = useState('');
    const [image, setImage] = useState('');
    const [imageSrc, setImageSrc] = useState('');

    const { mutate,isPending ,error} = useMutation({
        mutationFn: addPost,
        onSuccess: () => {
            toast.success('Post added successfully!');
            queryClient.invalidateQueries({ queryKey: ['profile'] });
            queryClient.invalidateQueries({ queryKey: ['posts'] });
        },
        onError: () => {
            toast.error(`Error: ${error.message}`);
        }
    });

    function clr() {
        setBody('');
        setImage('');
        setImageSrc('');
    }

    function handleAddPost(e) {
        e.preventDefault();
        const formData = new FormData();
        if (body) formData.append('body', body);
        if (image) formData.append('image', image);
        mutate(formData);
        clr();
    }

    function handleImageChange(e) {
        const file = e.target.files[0];
        if (file) {
            setImage(file)
            setImageSrc(URL.createObjectURL(file));
        }
    }

    return (
        <section className="min-w-[60%] max-sm:max-w-[90%]  p-5 rounded-xl shadow-lg dark:shadow-[rgba(0,167,244,0.08)] dark:shadow-l bg-white dark:bg-base-200">
            {isPending && (toast.loading('Posting...',{duration: 3000}))}
            <h2 className="text-2xl font-semibold mb-4 text-sky-600">Create a New Post</h2>
            <form onSubmit={handleAddPost} className="flex flex-col gap-4 min-w-full">
                <textarea
                    className="textarea textarea-bordered resize-none w-full"
                    rows={4}
                    placeholder="What's on your mind?"
                    value={body}
                    onChange={e => setBody(e.target.value)}
                    required
                />
                <input
                    type="file"
                    accept="image/*"
                    className="file-input file-input-bordered w-full"
                    onChange={handleImageChange}
                />
                {/* Preview */}
                {imageSrc && (
                    <img
                        src={imageSrc}
                        alt="Preview"
                        className="mt-2 max-h-48 rounded-lg border w-fit"
                    />
                )}
                <button
                    type="submit"
                    className="btn btn-info w-full"
                >
                    Post
                </button>
            </form>
            
        </section>
    )
}
