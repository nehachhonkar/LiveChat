import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Register from './components/Register'
import Login from './components/Login'
import Profile from "./components/Profile";
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Allusers from './components/Allusers';
import Contact from './components/Contact';

const App = () => {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login/>} />
     <Route path="/" element={<Register/>} />
     <Route path="/dashboard" element={<Dashboard/>} />
     <Route path="/allusers" element={<Allusers/>} />
     <Route path="/profile" element={<Profile />} />
     <Route path="/contact" element={<Contact/>} />
    </Routes>
    
    </BrowserRouter>
   
    </>
  )
}

export default App