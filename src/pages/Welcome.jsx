import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import styles from './Welcome.module.css'

export default function Welcome(){
  const nav = useNavigate()
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Welcome to PopX</h1>
        <p className={styles.lead}>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      </div>

      <div className={styles.actions}>
        <Button variant={'primary full'} onClick={()=>nav('/signup')}>Create Account</Button>
        <div style={{height:12}} />
        <Button variant={'ghost full'} onClick={()=>nav('/login')}>Already Registered? Login</Button>
      </div>
    </div>
  )
}
