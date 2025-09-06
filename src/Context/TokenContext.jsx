import { createContext, useEffect, useState } from "react";
import { getUserData } from "../components/API/Auth/logedUser.api";

export let TokenContext = createContext();

export default function TokenContextProvider(props) {

    let [token, setToken] = useState(null);
    let [userData, setUserData] = useState(null);

    async function getUserDataFn(){
        let res = await getUserData();
        setUserData(res?.user)
        console.log('rexponce User Data',res);
    }

    useEffect(()=> {
        if(localStorage.getItem('token')){
            setToken(localStorage.getItem('token'));
            getUserDataFn();
        }
    },[])

    return <TokenContext.Provider value={{token, setToken, userData}}>
        {props.children}
    </TokenContext.Provider>
}