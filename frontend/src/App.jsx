import { useContext, useState } from 'react'
import { ToastContainer } from 'react-toastify';
import { AuthContext } from './context/AuthContext';
import NavBar from './components/NavBar';
import { Navigate, Route, Routes } from 'react-router-dom';
import PostsPage from './pages/PostsPage';
import AddPost from './components/AddPost';
import Landing from './pages/Landing';
import Register from './pages/Register';

function App() {

  const { token } = useContext(AuthContext);

  return (
    <div className='h-screen'>
      <ToastContainer />
      {token ? (
        <>
          <NavBar />
          <Routes>
            <Route path='/posts' element={<PostsPage />} />
            <Route path='/' element={<Navigate to="/posts" />} />
            <Route path='/create-post' element={<AddPost />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path='/' element={<Landing />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      )}
    </div>
  )
}

export default App
