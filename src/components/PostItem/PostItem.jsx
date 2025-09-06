import Styles from './PostItem.module.css'
import errorImg from '../../assets/error-img.avif';

export default function PostItem({post}) {
    return (
    <div className='flex flex-col gap-3'>
        <div className="profile flex items-center gap-4">
            <div className="profile-image w-[50px] h-[50px] rounded-full overflow-hidden">
                <img src={post?.user?.photo} alt="Profile" className='w-full' />
            </div>
            <div className="profile-name">
                <h3 className='text-xl font-semibold'>{post?.user?.name}</h3>
                <p>{post?.createdAt.slice(0,10)}</p>
            </div>
        </div>
        <p className='des text-md'>{post?.body}</p>
        <img src={post?.image ? post?.image : errorImg } alt="Post" className='w-full rounded-lg overflow-hidden'/>
    </div>
    )
}
