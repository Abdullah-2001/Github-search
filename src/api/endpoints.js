export const USER_ENDPOINTS = {
  getUserByUsername: (id) => `users/${id}`,
  getUserRepoByUsername: (username) => `users/${username}/repos`,
};