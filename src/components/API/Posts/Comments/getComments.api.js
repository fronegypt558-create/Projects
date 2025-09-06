import axios from "axios";

export async function getComments(postId){
    let token = localStorage.getItem('token');
    const {data} = await axios.get(`https://linked-posts.routemisr.com/posts/${postId}/comments`,{
        headers: {
            token: token
        }
    })
    return data;
}
