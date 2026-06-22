import axios from "axios";

const API_URL =
"http://localhost:5000/api/dashboard1";

const getFreelancerStats =
(freelancerId) => {

  return axios.get(
    `${API_URL}/freelancer/${freelancerId}`
  );

};

export default {
  getFreelancerStats
};