import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import styles from './Login.module.css'

export default function Login(){
  const nav = useNavigate()
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')

  return (
    <div className={styles.wrap}>
      <div className={styles.header}><h3 className={styles.hLight}>Signin to your <span className={styles.hBold}>PopX account</span></h3>
        <p className={styles.lead}>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
      </div>

      <form className={styles.form} onSubmit={(e)=>{e.preventDefault();nav('/account-settings')}}>
        <Input label={'Email Address'} value={email} onChange={setEmail} />
        <Input label={'Password'} type={'password'} value={password} onChange={setPassword} />
        <div className={styles.actionRow}>
          <Button type="submit" variant={'primary full'}>Login</Button>
        </div>
      </form>
    </div>
  )
}
