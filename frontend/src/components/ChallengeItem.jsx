import styles from "./ChallengeItem.module.css";
import APIService from "../services/APIService";

export default function ChallengeItem({ challenge, onDelete, onEdit }) {
  function handleDelete() {
    APIService.delete(challenge.id)
      .then(() => {
        onDelete();
      })
      .catch((error) => {
        console.error(error);
      });
  }

  return (
    <>
      <div className={styles.challengeBody}>
        <h2>{challenge.name}</h2>
        <p>Description: {challenge.description}</p>
        <p>Difficulty: {challenge.difficulty}</p>
        <p>Tags: {challenge.tags.id}</p>
        <button onClick={handleDelete}>Delete Challenge</button>
        <button onClick={() => onEdit(challenge)}>Edit Challenge</button>
      </div>
    </>
  );
}
