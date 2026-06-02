import React, {useState} from 'react'
import Avatar from '../components/Avatar'
import styles from './AccountSettings.module.css'

export default function AccountSettings(){
  const [emailNotif,setEmailNotif]=useState(true)
  return (
    <div className={styles.wrap}>
      <div className={styles.top}>
        <Avatar size={96} />
        <div className={styles.info}>
          <div className={styles.name}>Marry Doe</div>
          <div className={styles.email}>Marry@Gmail.com</div>
        </div>
      </div>
      <p className={styles.bio}>Short bio about Marry Doe. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <div className={styles.card}>
        <div className={styles.row}>
          <div>
            <div className={styles.rowLabel}>Email Notifications</div>
            <div className={styles.rowDesc}>Receive updates and marketing emails</div>
          </div>
          <label className={styles.switch}>
            <input type="checkbox" checked={emailNotif} onChange={e=>setEmailNotif(e.target.checked)} />
            <span className={styles.slider}></span>
          </label>
        </div>

        <div className={styles.row}>
          <div>
            <div className={styles.rowLabel}>Privacy</div>
            <div className={styles.rowDesc}>Manage your privacy settings</div>
          </div>
          <div className={styles.arrow}>›</div>
        </div>

      </div>
    </div>
  )
}
