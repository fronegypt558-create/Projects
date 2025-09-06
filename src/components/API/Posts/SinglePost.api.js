import axios from "axios";

export async function getSinglePost(postId){
    let token = localStorage.getItem('token');
    const {data} = await axios.get(`https://linked-posts.routemisr.com/posts/${postId}`,{
        headers: {
            token: token
        }
    })
    return data;
}
