import axios from 'axios';
import { USER_ENDPOINTS } from '../../api/endpoints';

export const fetchUserByUsername = async (id) => {
  const response = await axios.get(`https://api.github.com/${USER_ENDPOINTS.getUserByUsername(id)}`);
  return response.data;
};

export const fetchUserRepoByUsername = async (username) => {
  const response = await axios.get(`https://api.github.com/${USER_ENDPOINTS.getUserRepoByUsername(username)}`);
  return response.data;
};