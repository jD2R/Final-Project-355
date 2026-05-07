import { useState, useEffect } from "react";
import APIService from "./services/APIService.js";
import ChallengeItem from "./components/ChallengeItem.jsx";
import UserNotification from "./components/UserNotification.jsx";
import AddEditChallenge from "./components/AddEditChallenge.jsx";
import Registration from "./components/Registration.jsx";
import Login from "./components/Login.jsx";
import { Routes, Route, useNavigate } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";

function App() {
  const [challenges, setChallenges] = useState([]);
  const [notification, setNotification] = useState(null);
  const [challengeToEdit, setChallengeToEdit] = useState(null);
  const navigate = useNavigate();

  function loadChallenges() {
    setNotification("Fetching challenges, please wait....");
    APIService.getChallenges()
      .then((response) => {
        setChallenges(response.data);
        setNotification(null);
      })
      .catch((error) => {
        if (error.response) {
          setNotification(
            "Server is being mean, said: " + error.response.status,
          );
        } else if (error.request) {
          setNotification("Couldn't talk to the server.");
        } else {
          setNotification("I'm sorry, Dave, I can't open the pod bay doors.");
        }
        // console.log(error.request);
        // console.log(error.response);
      });
  }

  function editChallenge(challenge) {
    setChallengeToEdit(challenge);
    navigate("/challenge/change/" + challenge.id);
  }
  useEffect(() => {
    loadChallenges();
  }, []);

  return (
    <>
      {notification && <UserNotification message={notification} />}
      <h2>Coding Challenges</h2>
      <NavBar />
      <Routes>
        <Route
          path="/registration"
          element={<Registration onCompletion={setNotification} />}
        />
        <Route
          path="/login"
          element={
            <Login
              onCompletion={setNotification}
              refreshCards={loadChallenges}
            />
          }
        />
        <Route
          path="/card/change"
          element={
            <ChallengeItem
              onSuccess={loadChallenges}
              onError={setNotification}
              challenge={challengeToEdit}
            />
          }
        />
        <Route
          path="/"
          element={challenges.map((item) => (
            <ChallengeItem
              key={item.id}
              challenge={item}
              onDelete={loadChallenges}
              onEdit={() => editChallenge(item)}
            />
          ))}
        />
        <Route
          path="/card/change/:cardId"
          element={
            <AddEditChallenge
              onSuccess={loadChallenges}
              onError={setNotification}
              challenge={challengeToEdit}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
