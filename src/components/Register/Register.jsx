import React from 'react'
import Styles from './Register.module.css'
import { useForm } from 'react-hook-form'
import axios from 'axios';
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';

export default function Register() {
    let navigate = useNavigate();
    let schema = z.object ({
        name:z.string().min(3,'name must be at latest 3 characters').nonempty('name is required'),
        email:z.string().email('email is not valid').nonempty('email is required'),
        password:z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,'password is not valid').nonempty('password is required'),
        rePassword:z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,'confirm password is not valid').nonempty('rePassword is required'),
        dateOfBirth:z.string().nonempty('date of birth is required'),
        gender:z.enum(['male','female'])
    }).refine((data) => data.password == data.rePassword,{
        message:"password not match",
        path:["rePassword"]
    });

    let {register,
        setError,
        handleSubmit,
        formState:{errors, isSubmitting}
        } = useForm({
            resolver:zodResolver(schema)
        });
    
    async function onSubmit(values) {
        try {
            let {data} = await axios.post ('https://linked-posts.routemisr.com/users/signup', values);
            if(data.message == "success"){
                navigate('/login');
            }
        }catch(error){
            setError('root',{message:error.response.data.error});
        }
    }

    return (
        <>
        <Helmet>
            <meta charSet="utf-8" />
            <title>Register</title>
        </Helmet>
        <section className='flex items-center justify-center bg-[#f2f2f2] w-full h-full dark:bg-base-100 py-[80px]'>
            <div className="container flex flex-col items-center justify-center my-auto">
                <div className="row">
                    <h1 className='text-4xl font-semibold text-sky-500 mb-7'>Linked Postes</h1>
                </div>
                <div className="row w-[60%] p-8 bg-white dark:bg-base-200">
                    <h3 className='text-2xl text-sky-500 mb-5'>Register Now</h3>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='flex flex-col gap-4'>
                            <input {...register("name")} type="text" name='name' placeholder="Type your name here" className="input w-full bg-[#f2f2f2] dark:bg-base-100"/>
                            {errors.name && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.name.message}</p>)}
                            <input {...register("email")} type="email" name='email' placeholder="Type your email here" className="input w-full bg-[#f2f2f2] dark:bg-base-100"/>
                            {errors.email && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.email.message}</p>)}
                            <input {...register("password")} type="password" name='password' placeholder="Type your password here" className="input w-full bg-[#f2f2f2] dark:bg-base-100"/>
                            {errors.password && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.password.message}</p>)}
                            <input {...register("rePassword")} type="password" name='rePassword' placeholder="Confirm your password here" className="input w-full bg-[#f2f2f2] dark:bg-base-100"/>
                            {errors.rePassword && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.rePassword.message}</p>)}
                            <input {...register("dateOfBirth")} type="date" name='dateOfBirth' className="input w-full bg-[#f2f2f2] dark:bg-base-100"/>
                            {errors.dateOfBirth && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.dateOfBirth.message}</p>)}
                        </div>
                        <div className='py-2.5 mt-2 flex flex-row gap-2'>
                            <input {...register("gender")} type="radio" id='male' value='male' name="gender" className="radio radio-info"/>
                            <label className='me-2' htmlFor="male">Male</label>
                            <input {...register("gender")} type="radio" id='female' value='female' name="gender" className="radio radio-info"/>
                            <label className='me-2' htmlFor="female">Female</label>
                        </div>
                            {errors.gender && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.gender.message}</p>)}
                            {errors.root && (<p className='text-white bg-[rgba(255,0,0,0.5)] p-2.5 rounded-md'>{errors.root.message}</p>)}
                        <button type="submit" className="btn btn-soft btn-info mt-2">
                            {isSubmitting ? <span class="loader"></span> : 'Signup'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
        </>
    )
}
