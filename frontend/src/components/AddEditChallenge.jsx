import { useState, useEffect } from "react";
import APIService from "../services/APIService";
import { useParams } from "react-router-dom";

export default function AddEditCard({ onSuccess, onError, challenge }) {
  const [name, setName] = useState(challenge ? challenge.name : "");
  const [description, setDescription] = useState(
    challenge ? challenge.description : "",
  );
  const [difficulty, setDifficulty] = useState(
    challenge ? challenge.difficulty : 1,
  );
  const [tags, setTags] = useState(challenge ? challenge.tags : []);
  const { challengeId } = useParams();

  function handleSubmit(event) {
    event.preventDefault();
    if (challenge) {
      updateChallenge();
    } else {
      addNewChallenge();
    }
  }
  function addNewChallenge() {
    const cardData = { name, description, difficulty, tags };
    APIService.addChallenge(cardData)
      .then(() => {
        onSuccess();
        clearForm();
      })
      .catch(() => {
        onError("Sorry, could not add that challenge.");
      });
  }

  function clearForm() {
    setName("");
    setDescription("");
    setDifficulty(1);
    setTags([]);
  }

  function updateChallenge() {
    if (challenge.id != challengeId) {
      onError("You don't belong here!");
      return;
    }
    const cardData = { ...challenge, name, description, difficulty, tags };
    APIService.updateChallenge(cardData)
      .then(() => {
        onSuccess();
        clearForm();
      })
      .catch(() => {
        onError("Sorry, could not update that challenge.");
      });
  }
  useEffect(() => {
    if (challenge) {
      setName(challenge.name);
      setDescription(challenge.description);
      setDifficulty(challenge.difficulty);
      setTags(challenge.tags);
    }
  }, [challenge]);
  return (
    <>
      <section>
        <h2>Challenge Form</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name: </label>
            <input
              type="text"
              placeholder="Challenge Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label>Description: </label>
            <input
              type="text"
              placeholder="Challenge Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label>Difficulty: </label>
            <input
              type="text"
              placeholder="Challenge Difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            />
          </div>
          <div>
            <label>Tags: </label>
            <input
              type="text"
              placeholder="Tags"
              value={tags}
              onChange={(e) =>
                setTags(e.target.value.split(",").map((tag) => tag.trim()))
              }
            />
          </div>
          <div>
            <button type="submit">Submit</button>
          </div>
        </form>
      </section>
    </>
  );
}
