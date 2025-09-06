import React, { useContext } from 'react'
import Styles from './Login.module.css'
import { useForm } from 'react-hook-form'
import axios from 'axios';
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { TokenContext } from '../../Context/TokenContext';
import { Helmet } from 'react-helmet';


export default function Login() {
    // Import the TokenContext to manage authentication state
    let {setToken} = useContext(TokenContext);
    // Initialize the useNavigate hook to programmatically navigate
    let navigate = useNavigate();
    // Define the validation schema using zod
    let schema = z.object ({
        email:z.string().email('email is not valid').nonempty('email is required'),
        password:z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,'password is not valid').nonempty('password is required'),
    })
    // Initialize the useForm hook with the schema for validation
    let {register,
        setError,
        handleSubmit,
        formState:{errors, isSubmitting}
        } = useForm({
            resolver:zodResolver(schema)
        });
    // Function to handle form submission
    async function onSubmit(values) {
        try {
            let {data} = await axios.post ('https://linked-posts.routemisr.com/users/signin', values);
            if(data.message == "success"){
                setToken(data.token);
                localStorage.setItem('token', data.token);
                navigate('/');
            }
        }catch(error){
            setError('root',{message:error.response.data.error});
        }
    }

    return (
        <>
        <Helmet>
            <meta charSet="utf-8" />
            <title>Login</title>
        </Helmet>
        <section className='flex items-center justify-center bg-[#f2f2f2] w-full h-[100vh] dark:bg-base-100 py-[80px]'>
            <div className="container flex flex-col justify-center items-center my-auto">
                <div className="row">
                    <h1 className='text-4xl font-semibold text-sky-500 mb-7'>Linked Postes</h1>
                </div>
                <div className="row w-[60%] p-8 bg-white dark:bg-base-200">
                    <h3 className='text-2xl text-sky-500 mb-5'>Login Now</h3>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='flex flex-col gap-4 mb-2.5'>
                            <input {...register("email")} type="email" name='email' placeholder="Type your email here" className="input w-full bg-[#f2f2f2] dark:bg-base-100"/>
                            {errors.email && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.email.message}</p>)}
                            <input {...register("password")} type="password" name='password' placeholder="Type your password here" className="input w-full bg-[#f2f2f2] dark:bg-base-100"/>
                            {errors.password && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.password.message}</p>)}
                        </div>
                            {errors.root && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.root.message}</p>)}
                        <button type="submit" className="btn btn-soft btn-info mt-2">
                            {isSubmitting ? <span className="loader"></span> : 'LogIn'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
        </>
    )
}
