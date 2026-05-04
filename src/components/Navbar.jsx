import React, { useContext, useState } from 'react'
import { FaUser } from 'react-icons/fa'
import { HiSun, HiMoon } from 'react-icons/hi'
import { RiSettings3Fill } from 'react-icons/ri'
import { ThemeContext } from '../context/ThemeContext'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

import SettingsModal from './SettingsModal'

const Navbar = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <>
      <div className="nav flex items-center justify-between px-[100px] h-[90px] border-b-[1px] border-gray-200 dark:border-gray-800">
        <div className="logo">
         <h3 className='text-[25px] font-[700] sp-text'>GenUI</h3>
        </div>
        <div className="icons flex items-center gap-[15px]">
          <div className="icon" onClick={toggleTheme}>
            {theme === 'dark' ? <HiSun /> : <HiMoon />}
          </div>
          {user ? (
            <div className="flex items-center gap-3 ml-2">
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 hidden md:block">{user.name}</span>
              <button onClick={logout} className="px-4 py-2 text-sm font-bold text-white bg-red-500/80 hover:bg-red-600 rounded-xl transition-all shadow-md">
                Logout
              </button>
            </div>
          ) : (
            <div className="icon" onClick={() => navigate('/auth')} title="Login / Sign Up">
              <FaUser />
            </div>
          )}
          <div className="icon cursor-pointer" onClick={() => setIsSettingsOpen(true)} title="Settings">
            <RiSettings3Fill />
          </div>
        </div>
      </div>
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  )
}

export default Navbar