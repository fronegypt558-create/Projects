import axios from "axios";

export async function getAllPosts(){
    let token = localStorage.getItem('token');
    const {data} = await axios.get('https://linked-posts.routemisr.com/posts?limit=10',{
        headers: {
            token: token
        }
    })
    return data;
}
