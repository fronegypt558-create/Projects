import axios from "axios";

export async function deletePost(postId) {
    let token = localStorage.getItem('token');
    const { data } = await axios.delete(
        `https://linked-posts.routemisr.com/posts/${postId}`,
        {
            headers: {
                token: token
            }
        }
    );
    return data;
}
