import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import styles from './Signup.module.css'

export default function Signup(){
  const nav = useNavigate()
  const [fullName,setFullName]=useState('')
  const [phone,setPhone]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [company,setCompany]=useState('')
  const [agency,setAgency]=useState('no')

  return (
    <div className={styles.wrap}>
      <div className={styles.header}><h3 className={styles.hLight}>Create your <span className={styles.hBold}>PopX account</span></h3></div>
      <form className={styles.form} onSubmit={(e)=>{e.preventDefault();nav('/account-settings')}}>
        <Input label={'Full Name'} required value={fullName} onChange={setFullName} />
        <Input label={'Phone Number'} required value={phone} onChange={setPhone} />
        <Input label={'Email Address'} required value={email} onChange={setEmail} />
        <Input label={'Password'} required type={'password'} value={password} onChange={setPassword} />
        <Input label={'Company Name (optional)'} value={company} onChange={setCompany} />

        <div className={styles.radioGroup}>
          <div className={styles.radioLabel}>Are you an Agency? *</div>
          <label className={styles.radio}><input type="radio" name="agency" value="yes" checked={agency==='yes'} onChange={()=>setAgency('yes')} /> Yes</label>
          <label className={styles.radio}><input type="radio" name="agency" value="no" checked={agency==='no'} onChange={()=>setAgency('no')} /> No</label>
        </div>

        <div className={styles.actionRow}>
          <Button type="submit" variant={'primary full'}>Create Account</Button>
        </div>
      </form>
    </div>
  )
}
