import React from 'react'
import styles from './Avatar.module.css'

export default function Avatar({size=96, name='Marry Doe'}){
  // Using a placeholder avatar image URL
  const avatarUrl = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop'
  
  return (
    <div className={styles.wrap} style={{width:size, height:size}}>
      <img src={avatarUrl} alt={name} className={styles.img} />
      <div className={styles.cam}>📷</div>
    </div>
  )
}
