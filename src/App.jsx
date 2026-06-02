import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Signup from './pages/Signup'
import Login from './pages/Login'
import AccountSettings from './pages/AccountSettings'
import styles from './styles/App.module.css'

export default function App(){
  return (
    <BrowserRouter>
      <div className={styles.appBackground}>
        <div className={styles.mobileFrame}>
          <Routes>
            <Route path="/" element={<Welcome/>} />
            <Route path="/signup" element={<Signup/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/account-settings" element={<AccountSettings/>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
