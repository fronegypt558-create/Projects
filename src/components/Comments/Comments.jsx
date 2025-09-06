// import React, { useState } from 'react'
import Styles from './Comments.module.css'
import Loader from '../Loader/Loader';
import errorImg from '../../assets/user-defult.avif';

export default function Comments({comment}) {

    return (
    <>
        <li key={comment?._id} className="flex items-start gap-3 bg-gray-50 dark:bg-base-100 rounded-lg p-4">
            <img
                src={comment?.commentCreator?.photo.includes('undefined') ? errorImg : comment?.commentCreator?.photo}
                alt={comment?.commentCreator?.name || 'User'}
                className="w-10 h-10 rounded-full object-cover border"
            />
            <div className="flex-1">
                <div className="flex flex-col">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{comment?.commentCreator?.name || 'Unknown'}</span>
                    <span className="text-xs text-gray-400">{comment?.content}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{comment.body}</p>
            </div>
        </li>
    </>
    )
}
