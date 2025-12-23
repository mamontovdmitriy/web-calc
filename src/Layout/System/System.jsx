import styles from './System.module.css'

export default function System({children}) {
  return (
    <div className={styles.layout}>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  )
}
