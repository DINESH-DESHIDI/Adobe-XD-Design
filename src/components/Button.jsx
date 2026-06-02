import React from 'react'
import styles from './Button.module.css'

export default function Button({children, variant='primary', onClick, type='button'}){
  const variants = variant.split(' ')
  const classNames = [styles.button, ...variants.map(v => styles[v])].filter(Boolean).join(' ')
  
  return (
    <button type={type} className={classNames} onClick={onClick}>
      {children}
    </button>
  )
}
