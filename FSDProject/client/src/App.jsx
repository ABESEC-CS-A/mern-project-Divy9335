import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}>
        <Route path='/about' element={<h1>About page</h1>}/>
        <Route path='/contact' element={<h1>Contact page</h1>}/>
        <Route path='/register' element={<h1>Register here</h1>}/>
        <Route path='/login' element={<h1>Login here</h1>}/>
        </Route>
        <Route path='*' element={<h1>404 not found error</h1>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
