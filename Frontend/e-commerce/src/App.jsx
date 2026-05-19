import { useEffect, useState } from 'react'
import Login from './pages/Login'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Header from './Comman/Header'
import Profile from './pages/Profile'
import axios from 'axios'
import ProtectedRoute from './Comman/ProtectedRoute'


function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const [data, SetData] = useState([]);

  useEffect(() => {
    if (token) {
      axios.get(
        "http://localhost:5000/api/admin/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
        .then((res) => {
          SetData(res.data.user.CheckEmail);
        })

        .catch((err) => {
          console.log(err);


          localStorage.removeItem("token");
          setToken("");
        });
    }
  }, [token])



  return (
    <>
      <Header token={token} setToken={setToken} />
      <Routes>
        <Route path='/' element={<Home token={token} setToken={setToken} />} />
        <Route path='/login' element={<Login token={token} setToken={setToken} />} />
        <Route path='/register' element={<Register />} />
        <Route path='/profile'
          element={<ProtectedRoute>
            <Profile Data={data}/>
          </ProtectedRoute>} />
      </Routes>
    </>
  )
}

export default App
