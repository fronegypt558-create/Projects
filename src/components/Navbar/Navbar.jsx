import React, { useContext } from 'react'
import Styles from './Navbar.module.css'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { TokenContext } from '../../Context/TokenContext';
import userImg from '../../assets/user-defult.avif'
export default function Navbar() {
  const {token,setToken,userData} = useContext(TokenContext);
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem('token');
    if (setToken) setToken(null);
    navigate('/login');
  }

  return (
    <section className='fixed top-0 right-0 left-0 bg-white dark:bg-base-200 shadow-lg dark:shadow-[rgba(0,167,244,0.08)] z-10'>
      <div className="navbar max-w-[80%] max-sm:max-w-[95%] mx-auto">
        <div className="flex-1">
          <Link to='/' className="text-sky-500 font-semibold text-2xl">Linked Post</Link>
        </div>
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src={userData?.photo || userImg}
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-200 rounded-box z-1 mt-3 w-52 p-2 shadow dark:shadow-gray-800">
            {token ?
              <>
                <li><NavLink to='/'>Home</NavLink></li>
                <li><NavLink to={`/profile/${userData?._id}`}>Profile</NavLink></li>
                <li>
                  <button onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </> :
              <>
                <li><NavLink to='/login'>Login</NavLink></li>
                <li><NavLink to='/register'>Register</NavLink></li>
              </>}
          </ul>
        </div>
      </div>
    </section>
  )
}
