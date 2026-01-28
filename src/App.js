

import React from 'react'
import { HashRouter as Router, Routes, Route, HashRouter } from 'react-router-dom';
import Home from './pages/Home';
import Contact from './pages/Contact';
import About from './pages/About';
import Allproduct from './pages/Allproduct';
import Productdetails from './pages/Productdetails';

function App() {
  return (
   <HashRouter>
   <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/contact' element={<Contact/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='/allproduct' element={<Allproduct/>}></Route>
    <Route path='/productdetails' element={<Productdetails/>}></Route>
    
   </Routes>
   </HashRouter>
  )
}

export default App