import axios from "axios";

const API_BASE_URL = "https://localhost:7244/api";

export default {
  getChallenges: () => {
    return axios.get(`${API_BASE_URL}/challenge`);
  },
  deleteChallenge: (challengeId) => {
    return axios.delete(`${API_BASE_URL}/challenge/${challengeId}`);
  },
  addChallenge: (challenge) => {
    return axios.post(`${API_BASE_URL}/challenge`, challenge);
  },
  updateChallenge: (challenge) => {
    return axios.put(`${API_BASE_URL}/challenge/${challenge.id}`, challenge);
  },
};
