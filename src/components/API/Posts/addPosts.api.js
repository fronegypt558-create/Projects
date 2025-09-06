import axios from "axios";

export async function addPost(formData) {
    let token = localStorage.getItem('token');
    const { data } = await axios.post(
        'https://linked-posts.routemisr.com/posts',
        formData,
        {
            headers: {
                token: token,
                'Content-Type': 'multipart/form-data'
            }
        }
    );
    return data;
}
