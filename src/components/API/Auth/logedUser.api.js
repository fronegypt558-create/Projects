import axios from "axios";

export async function getUserData(){
    let token = localStorage.getItem('token');
    const {data} = await axios.get(`https://linked-posts.routemisr.com/users/profile-data`,{
        headers: {
            token: token
        }
    })
    return data;
}
