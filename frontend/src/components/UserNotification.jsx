import styles from "./UserNotification.module.css";

export default function UserNotification({ message }) {
  return (
    <div className={styles.notification}>
      <h3>
        <span class="material-symbols-outlined">info</span>
        {message}
      </h3>
    </div>
  );
}
