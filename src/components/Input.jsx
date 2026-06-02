import React from 'react'
import styles from './Input.module.css'

export default function Input({label, required, value, onChange, type='text', placeholder}){
  return (
    <label className={styles.field}>
      <div className={styles.label}><span className={styles.labelText}>{label}{required? ' *': ''}</span></div>
      <input className={styles.input} value={value} onChange={e=>onChange(e.target.value)} type={type} placeholder={placeholder} />
    </label>
  )
}
