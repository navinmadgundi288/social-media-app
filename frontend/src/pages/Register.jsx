import * as React from 'react';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { assets } from '../assets/assets.js';
import Tilt from "react-parallax-tilt";
import { useNavigate } from 'react-router-dom';


const Register = () => {
  const navigate = useNavigate();

  const { handleRegister } = useContext(AuthContext);

  const [userFormData, setUserFormData] = useState({
    username: "",
    email: "",
    password: "",
    avatar: "",
  });

  const handleChange = (e) => {
    const { name, files, value } = e.target;

    if (name === "avatar") {
      setUserFormData(prev => ({ ...prev, avatar: files[0] }));
    } else {
      setUserFormData(prev => ({ ...prev, [name]: value }));
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleRegister(userFormData.username, userFormData.email, userFormData.password, userFormData.avatar);
    navigate('/');
  }

  return (
    <div className='flex flex-col lg:flex-row item-center justify-center min-h-screen text-red p-6'>
      <div className='md:flex md:w-1/2 items-center justify-center'>
        <Tilt scaleFactor={1.4}>
          <h1>Unified Mentor Socials</h1>
          <img
            src={assets.baner}
            alt="Logo"
            className='max-w-2xl mt-6 rotate-3 border rounded-lg border-gray-700 transition-transform duration-500 ease-in-out transform hover:translate-x-2 shadow-xl shadow-black hover:translate-y-2 lg:block'
          />

        </Tilt>
      </div>

      <div className='flex-1 max-w-md mx-4 sm:mx-auto p-4 border border-gray-500 rounded-xl'>
        <div className="rounded-lg p-6 shadow-lg">
          <img
            src={assets.logo}
            alt="logo"
            className='w-full h-22'
          />

          <form onSubmit={handleSubmit} className='space-y-4'>
            <input
              type="text"
              value={userFormData.username}
              name='username'
              onChange={handleChange}
              placeholder='username'
              className='w-full p-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring focus:ring-blue-500'
            />

            <input
              type="text"
              value={userFormData.email}
              name='email'
              onChange={handleChange}
              placeholder='email'
              className='w-full p-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring focus:ring-blue-500'
            />

            <input
              type="password"
              value={userFormData.password}
              name='password'
              onChange={handleChange}
              placeholder='password'
              className='w-full p-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring focus:ring-blue-500'
            />

            <input
              type="file"
              name='avatar'
              onChange={handleChange}
              placeholder='avatar'
              className='w-full p-3 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring focus:ring-blue-500'
            />

            <button type='submit' className='w-full py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-bold'>
              Sign Up
            </button>
          </form>

          <div className="flex items-center my-4">
            <hr className='flex-1 border-gray-700' />
            <span className="px-2 text-gray-500">OR</span>
            <hr className='flex-1 border-gray-700' />
          </div>

          <button type='submit' className='w-full py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-bold'
            onClick={() => navigate('/')}
          >
            Log In
          </button>


        </div>
      </div>
    </div>
  );
}

export default Register;
