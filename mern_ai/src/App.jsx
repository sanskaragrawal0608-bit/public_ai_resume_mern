import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import SideBar from './component/Sidebar/Sidebar.jsx'
import './App.css'
import { Routes, Route } from 'react-router-dom';
import Admin from './component/Admin/Admin.jsx';
import History from './component/History/History.jsx';
import Dashboard from './component/Dashboard/Dashboard.jsx';
import Login from './component/Login/Login.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className='App'>
    <SideBar />
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/history" element={<History />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
    </div>
  )
}

export default App
