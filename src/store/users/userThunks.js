import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchUserByUsername, fetchUserRepoByUsername } from './userAPI';

export const getUser = createAsyncThunk(
  'user/getUser',
  async (userId, { rejectWithValue }) => {
    try {
      const user = await fetchUserByUsername(userId);
      return user;
    } catch (error) {
      if (error.code === "ERR_NETWORK") {
        return rejectWithValue({ message: 'Network error' });
      } else {
        return rejectWithValue(error.response?.data || 'Failed to fetch user');
      }
    }
  }
);

export const getUserRepos = createAsyncThunk(
  'user/getUserRepos',
  async (username, { rejectWithValue, getState }) => {
    try {
      const user = await fetchUserRepoByUsername(username);
      return user;
    } catch (error) {
      if (error.code === "ERR_NETWORK") {
        return rejectWithValue({ message: 'Network error' });
      } else {
        return rejectWithValue(error.response?.data || 'Failed to fetch user');
      }
    }
  }
);